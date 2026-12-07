const storageKey = "jeffrey-marta:wedding:guest:v1";
export function saveKey(key: string) {
  try {
    localStorage.setItem(storageKey, key);
    return true;
  } catch {
    return false;
  }
}
export function selectedGuest(): { key: string; name: string } | null {
  let key: string | null;
  try {
    key = localStorage.getItem(storageKey);
  } catch {
    return null;
  }
  if (!key) return null;
  const records: [string, string][] = JSON.parse(
    document.querySelector<HTMLElement>("[data-identity-list]")?.dataset
      .identityList ?? "[]",
  );
  const record = records.find(([id]) => id === key);
  if (!record) {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      /* Storage may be read-only. */
    }
    return null;
  }
  return { key, name: record[1] };
}
