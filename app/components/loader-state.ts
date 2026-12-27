export const LOADER_DONE_EVENT = "awssbg:loader-done";

export function markLoaderDone() {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.loaderDone = "true";
  window.dispatchEvent(new Event(LOADER_DONE_EVENT));
}

export function isLoaderDone() {
  return (
    typeof document !== "undefined" &&
    document.documentElement.dataset.loaderDone === "true"
  );
}
