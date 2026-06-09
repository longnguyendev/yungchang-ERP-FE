export function removeLocalStorage(key: string) {
  localStorage.removeItem(key);
  window.dispatchEvent(
    new StorageEvent('local-storage', {
      key,
    })
  );
}
export function addLocalStorage(key: string, value: string) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(
    new StorageEvent('local-storage', {
      key,
    })
  );
}