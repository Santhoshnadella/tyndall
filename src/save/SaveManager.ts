/**
 * TYNDALL — SaveManager
 * Robust checkpoint and persistence manager using IndexedDB with fallback to localStorage.
 * Handles player position, unlocked abilities, puzzle states, and active objectives.
 */

export interface PlayerSaveState {
  position: { x: number; y: number; z: number };
  rotation: { yaw: number; pitch: number };
  unlockedAbilities: {
    lumenSight: boolean;
    beamControl: boolean;
    prismSplit: boolean;
    reflection: boolean;
  };
}

export interface SaveGameData {
  version: string;
  timestamp: number;
  checkpointId: string;
  objectiveText: string;
  stageIndex: number;
  player: PlayerSaveState;
  solvedPuzzles: string[];
}

const DB_NAME = 'tyndall_save_db';
const DB_VERSION = 1;
const STORE_NAME = 'save_slots';
const PRIMARY_KEY = 'current_checkpoint';
const STORAGE_FALLBACK_KEY = 'tyndall_checkpoint_fallback';

export class SaveManager {
  private _db: IDBDatabase | null = null;
  private _isReady: boolean = false;
  private _fallbackMode: boolean = false;
  private _inMemoryStore: Map<string, SaveGameData> = new Map();

  constructor() {
    this._initDatabase();
  }

  private _initDatabase(): Promise<void> {
    if (typeof indexedDB === 'undefined') {
      console.warn('[SaveManager] IndexedDB unavailable, falling back to storage/memory');
      this._fallbackMode = true;
      this._isReady = true;
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      try {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
          const db = (event.target as IDBOpenDBRequest).result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };

        request.onsuccess = (event: Event) => {
          this._db = (event.target as IDBOpenDBRequest).result;
          this._isReady = true;
          resolve();
        };

        request.onerror = () => {
          console.warn('[SaveManager] IndexedDB open error, using storage fallback');
          this._fallbackMode = true;
          this._isReady = true;
          resolve();
        };
      } catch (err) {
        console.warn('[SaveManager] IndexedDB exception, fallback mode:', err);
        this._fallbackMode = true;
        this._isReady = true;
        resolve();
      }
    });
  }

  public async saveCheckpoint(
    checkpointId: string,
    stageIndex: number,
    objectiveText: string,
    player: PlayerSaveState,
    solvedPuzzles: string[]
  ): Promise<boolean> {
    const data: SaveGameData = {
      version: '1.0.0',
      timestamp: Date.now(),
      checkpointId,
      stageIndex,
      objectiveText,
      player,
      solvedPuzzles: [...solvedPuzzles]
    };

    if (this._fallbackMode || !this._db) {
      this._inMemoryStore.set(PRIMARY_KEY, data);
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_FALLBACK_KEY, JSON.stringify(data));
        }
      } catch (e) {
        // Fallback gracefully to memory store
      }
      console.log(`[SaveManager] Checkpoint '${checkpointId}' saved via storage fallback.`);
      return true;
    }

    return new Promise((resolve) => {
      try {
        const tx = this._db!.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(data, PRIMARY_KEY);

        req.onsuccess = () => {
          console.log(`[SaveManager] Checkpoint '${checkpointId}' saved to IndexedDB.`);
          resolve(true);
        };

        req.onerror = () => {
          console.error('[SaveManager] Transaction failed to save checkpoint');
          resolve(false);
        };
      } catch (err) {
        console.error('[SaveManager] Error during save transaction:', err);
        resolve(false);
      }
    });
  }

  public async loadCheckpoint(): Promise<SaveGameData | null> {
    if (this._fallbackMode || !this._db) {
      try {
        if (typeof localStorage !== 'undefined') {
          const raw = localStorage.getItem(STORAGE_FALLBACK_KEY);
          if (raw) {
            return JSON.parse(raw) as SaveGameData;
          }
        }
      } catch (e) {
        // Fallback to memory
      }
      return this._inMemoryStore.get(PRIMARY_KEY) || null;
    }

    return new Promise((resolve) => {
      try {
        const tx = this._db!.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(PRIMARY_KEY);

        req.onsuccess = () => {
          if (req.result) {
            resolve(req.result as SaveGameData);
          } else {
            resolve(null);
          }
        };

        req.onerror = () => {
          console.error('[SaveManager] Transaction error reading checkpoint');
          resolve(null);
        };
      } catch (err) {
        console.error('[SaveManager] Error reading from IndexedDB:', err);
        resolve(null);
      }
    });
  }

  public async clearSave(): Promise<void> {
    this._inMemoryStore.clear();

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(STORAGE_FALLBACK_KEY);
      }
    } catch (e) {
      // Ignore
    }

    if (this._db) {
      try {
        const tx = this._db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.delete(PRIMARY_KEY);
      } catch (err) {
        console.warn('[SaveManager] Error clearing IndexedDB slot:', err);
      }
    }
    console.log('[SaveManager] Checkpoint data cleared.');
  }

  public get isReady(): boolean {
    return this._isReady;
  }
}
