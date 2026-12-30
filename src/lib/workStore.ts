/** Lets other sections ask the work grid to show everything before jumping to an item. */
const listeners = new Set<() => void>();

export function revealWork() {
  listeners.forEach((listener) => listener());
}

export function onRevealWork(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
