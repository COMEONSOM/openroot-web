/**
 * Copy legacy Openroot browser data into Flamepost namespaces without deleting
 * the source values. Keeping the originals makes the migration reversible and
 * protects data in browsers where storage writes are temporarily unavailable.
 */
export function migrateStorageKey(
  storage: Storage,
  legacyKey: string,
  currentKey: string,
): void {
  try {
    if (storage.getItem(currentKey) !== null) return;
    const legacyValue = storage.getItem(legacyKey);
    if (legacyValue !== null) storage.setItem(currentKey, legacyValue);
  } catch {
    // Storage can be blocked or full; callers still work with any current data.
  }
}

export function migrateBrandStorage(): void {
  if (typeof window === "undefined") return;

  const sessionKeys = [
    ["openrootUser", "flamepostUser"],
    ["openrootUserUID", "flamepostUserUID"],
    ["openrootOpenProfileDetails", "flamepostOpenProfileDetails"],
    ["openrootAdmin", "flamepostAdmin"],
  ] as const;
  const localKeys = [
    ["openroot_travel_expense_users", "flamepost_travel_expense_users"],
    ["openroot_travel_expense_expenses", "flamepost_travel_expense_expenses"],
  ] as const;

  try {
    const sessionStorage = window.sessionStorage;
    const localStorage = window.localStorage;

    for (const [legacyKey, currentKey] of sessionKeys) {
      migrateStorageKey(sessionStorage, legacyKey, currentKey);
    }
    for (const [legacyKey, currentKey] of localKeys) {
      migrateStorageKey(localStorage, legacyKey, currentKey);
    }

    // Course receipts are session scoped and use one key per course ID.
    for (let index = 0; index < window.sessionStorage.length; index += 1) {
      const key = window.sessionStorage.key(index);
      if (!key?.startsWith("openroot:payment:")) continue;
      const currentKey = key.replace(/^openroot:payment:/, "flamepost:payment:");
      migrateStorageKey(sessionStorage, key, currentKey);
    }
  } catch {
    // Continue with the rest of the app if storage enumeration is unavailable.
  }
}
