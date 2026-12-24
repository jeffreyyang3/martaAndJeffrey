export const storageKey = "jeffrey-marta:wedding:guest:v1";
export const unsetName = "Name Unset";

export function saveKey(key: string) {
  try {
    localStorage.setItem(storageKey, key);
    return localStorage.getItem(storageKey) === key;
  } catch {
    return false;
  }
}
