import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { StudentProfile } from '@/types/domain';

export interface LocalUserAccount {
  id: string;
  email: string;
  password_hash: string;
  full_name: string;
  created_at: string;
}

/**
 * Bentuk data lokal. Field lama (placement_results, review_items, dst.) dari versi
 * sebelumnya tetap dipertahankan apa adanya di file agar tidak ada data yang hilang.
 */
export interface LocalDatabaseShape {
  users: LocalUserAccount[];
  profiles: Record<string, StudentProfile>;
  [legacyKey: string]: unknown;
}

const DATA_DIR = path.join(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'local-store.json');

export function readLocalDb(): LocalDatabaseShape {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return { users: [], profiles: {} };
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LocalDatabaseShape>;
    return {
      ...parsed,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      profiles:
        parsed.profiles && typeof parsed.profiles === 'object' ? parsed.profiles : {},
    };
  } catch {
    return { users: [], profiles: {} };
  }
}

export function writeLocalDb(db: LocalDatabaseShape): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

export const LOCAL_AUTH_COOKIE = 'icantooth_local_uid';
