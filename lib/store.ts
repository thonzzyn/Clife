import 'server-only';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

export type Lido<T> = { value: T; etag: string };

export class ConflitoDeVersao extends Error {
  constructor() {
    super('O registro mudou enquanto era salvo.');
  }
}
export class JaExiste extends Error {
  constructor() {
    super('Esse registro já existe.');
  }
}

export interface Store {
  getJSON<T>(key: string): Promise<Lido<T> | null>;
  /** ifMatch: só grava se a versão não mudou. onlyIfNew: só grava se ainda não existe. */
  putJSON(key: string, value: unknown, opts?: { ifMatch?: string; onlyIfNew?: boolean }): Promise<void>;
  del(key: string): Promise<void>;
}

// ---------- Arquivos locais (desenvolvimento e testes) ----------
class FsStore implements Store {
  constructor(private base: string) {}
  private file(key: string) {
    if (key.includes('..')) throw new Error('chave inválida');
    return path.join(this.base, key);
  }
  async getJSON<T>(key: string): Promise<Lido<T> | null> {
    try {
      const raw = await fs.readFile(this.file(key), 'utf8');
      return { value: JSON.parse(raw) as T, etag: createHash('sha1').update(raw).digest('hex') };
    } catch (e: unknown) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw e;
    }
  }
  async putJSON(key: string, value: unknown, opts?: { ifMatch?: string; onlyIfNew?: boolean }) {
    const file = this.file(key);
    await fs.mkdir(path.dirname(file), { recursive: true });
    if (opts?.onlyIfNew || opts?.ifMatch) {
      const atual = await this.getJSON(key);
      if (opts.onlyIfNew && atual) throw new JaExiste();
      if (opts.ifMatch && atual?.etag !== opts.ifMatch) throw new ConflitoDeVersao();
    }
    await fs.writeFile(file, JSON.stringify(value), 'utf8');
  }
  async del(key: string) {
    await fs.rm(this.file(key), { force: true });
  }
}

// ---------- Vercel Blob privado (produção) ----------
class BlobStore implements Store {
  async getJSON<T>(key: string): Promise<Lido<T> | null> {
    const { get } = await import('@vercel/blob');
    const res = await get(key, { access: 'private', useCache: false });
    if (!res || res.statusCode !== 200) return null;
    const raw = await new Response(res.stream).text();
    return { value: JSON.parse(raw) as T, etag: res.blob.etag };
  }
  async putJSON(key: string, value: unknown, opts?: { ifMatch?: string; onlyIfNew?: boolean }) {
    const { put, BlobPreconditionFailedError } = await import('@vercel/blob');
    if (opts?.onlyIfNew && (await this.getJSON(key))) throw new JaExiste();
    try {
      await put(key, JSON.stringify(value), {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: !opts?.onlyIfNew,
        contentType: 'application/json',
        cacheControlMaxAge: 60,
        ...(opts?.ifMatch ? { ifMatch: opts.ifMatch } : {}),
      });
    } catch (e) {
      if (e instanceof BlobPreconditionFailedError) throw new ConflitoDeVersao();
      // Sem permissão de sobrescrever: se agora existe, outra gravação chegou antes.
      if (opts?.onlyIfNew && (await this.getJSON(key))) throw new JaExiste();
      throw e;
    }
  }
  async del(key: string) {
    const { del } = await import('@vercel/blob');
    await del(key);
  }
}

let _store: Store | null = null;
export function store(): Store {
  if (_store) return _store;
  const usarBlob =
    process.env.STORAGE !== 'fs' &&
    Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
  _store = usarBlob ? new BlobStore() : new FsStore(process.env.DATA_DIR || path.join(process.cwd(), '.data'));
  return _store;
}

/** Atualiza um JSON com repetição em caso de conflito (contadores, listas). */
export async function atualizar<T>(key: string, inicial: T, fn: (atual: T) => T): Promise<T> {
  const s = store();
  for (let tentativa = 0; tentativa < 5; tentativa++) {
    const lido = await s.getJSON<T>(key);
    const novo = fn(lido ? lido.value : inicial);
    try {
      if (lido) await s.putJSON(key, novo, { ifMatch: lido.etag });
      else await s.putJSON(key, novo, { onlyIfNew: true });
      return novo;
    } catch (e) {
      if (e instanceof ConflitoDeVersao || e instanceof JaExiste) continue;
      throw e;
    }
  }
  throw new ConflitoDeVersao();
}
