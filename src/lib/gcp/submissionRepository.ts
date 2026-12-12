import 'server-only';
import { Firestore } from '@google-cloud/firestore';
import type { StoredSubmission } from '@/types/submissions';
import { COLLECTIONS } from './collections';

export interface SubmissionRepository {
  save(record: StoredSubmission): Promise<void>;
}

class FirestoreSubmissionRepository implements SubmissionRepository {
  private readonly db: Firestore;
  constructor() {
    // On Cloud Run credentials and project id come from the service account automatically.
    this.db = new Firestore({
      ignoreUndefinedProperties: true,
      ...(process.env.GCP_PROJECT_ID ? { projectId: process.env.GCP_PROJECT_ID } : {}),
    });
  }
  async save(record: StoredSubmission): Promise<void> {
    await this.db.collection(COLLECTIONS[record.type]).doc(record.id).set(record);
  }
}

class MemorySubmissionRepository implements SubmissionRepository {
  private readonly items = new Map<string, StoredSubmission>();
  async save(record: StoredSubmission): Promise<void> {
    this.items.set(record.id, record);
    console.info(`[memory-store] ${record.type} ${record.id} (set STORAGE_DRIVER=firestore to persist)`);
  }
}

let instance: SubmissionRepository | undefined;

export function getSubmissionRepository(): SubmissionRepository {
  if (!instance) {
    const driver = process.env.STORAGE_DRIVER ?? (process.env.NODE_ENV === 'production' ? 'firestore' : 'memory');
    instance = driver === 'firestore' ? new FirestoreSubmissionRepository() : new MemorySubmissionRepository();
  }
  return instance;
}
