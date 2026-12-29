/**
 * Makes the phone's Back button close the open sheet, or return to the Today screen,
 * instead of leaving the app.
 */
interface Layer {
  close: () => void;
}

const layers: Layer[] = [];
let pendingBack = 0; // entries closed from the UI whose history entry still has to go
let ignorePops = 0;

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    if (ignorePops > 0) {
      ignorePops--;
      return;
    }
    layers.pop()?.close();
  });
}

function flushPendingBack() {
  if (pendingBack === 0) return;
  const steps = pendingBack;
  pendingBack = 0;
  ignorePops++;
  window.history.go(-steps);
}

/** Registers something Back should close. Call the returned function when it closes by itself. */
export function pushBackLayer(close: () => void): () => void {
  const layer: Layer = { close };
  layers.push(layer);
  if (pendingBack > 0) {
    pendingBack--; // reuse the history entry that was about to be removed
  } else {
    try {
      window.history.pushState({ panchdeepLayer: layers.length }, '');
    } catch {
      // Sandboxed frame: Back keeps its normal behaviour
    }
  }
  return () => {
    const idx = layers.indexOf(layer);
    if (idx === -1) return;
    layers.splice(idx, 1);
    pendingBack++;
    window.setTimeout(flushPendingBack, 0);
  };
}
