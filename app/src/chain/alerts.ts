/**
 * App-wide paid-message alerts over TapeRelay (TAP-14). The listener lives here, not in a view, so it
 * keeps running while the recipient moves around the app, e.g. with Voxro left open in TapeTape's DeWEB
 * browser. Each notice raises an in-page banner, a short chime, a vibration and a title badge; a system
 * notification is added only where the browser offers one (TapeTape's WebView usually does not).
 */
import { useSyncExternalStore } from 'react';
import { listenNotifications, type Notice } from './relay.ts';
import type { InboxView } from '../model.ts';

export type ListenStatus = 'listening' | 'retrying' | 'stopped';
export interface Alert {
  inboxId: number;
  handle: string;
  ticketId: number;
  token: string;
  amount: string;
  at: number;
}
interface Listener {
  stop: () => void;
  status: ListenStatus;
  detail: string;
}

let listeners: ReadonlyMap<number, Listener> = new Map();
let alerts: readonly Alert[] = [];
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};
const setListener = (id: number, l: Listener | null) => {
  const m = new Map(listeners);
  if (l) m.set(id, l);
  else m.delete(id);
  listeners = m;
  emit();
};

// ─── attention: chime, vibration, title badge ──────────────────────────────────────────────────
let audio: AudioContext | null = null;
/** Created inside the click that starts listening, so mobile browsers allow it to play later. */
function unlockAudio() {
  try {
    audio ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    void audio.resume();
  } catch {
    audio = null;
  }
}
function chime() {
  if (!audio) return;
  const t0 = audio.currentTime;
  for (const [i, f] of [880, 1320].entries()) {
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0 + i * 0.14);
    g.gain.exponentialRampToValueAtTime(0.25, t0 + i * 0.14 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.14 + 0.35);
    o.connect(g).connect(audio.destination);
    o.start(t0 + i * 0.14);
    o.stop(t0 + i * 0.14 + 0.4);
  }
}
const baseTitle = () => document.title.replace(/^\(\d+\) /, '');
function badgeTitle() {
  const n = alerts.length;
  document.title = n ? `(${n}) ${baseTitle()}` : baseTitle();
}

function raise(inbox: InboxView, n: Notice, line: string) {
  if (alerts.some((a) => a.ticketId === n.ticketId)) return;
  alerts = [{ inboxId: inbox.id, handle: inbox.handle, ticketId: n.ticketId, token: n.token, amount: n.amount, at: Date.now() }, ...alerts].slice(0, 8);
  emit();
  badgeTitle();
  chime();
  try {
    navigator.vibrate?.([140, 70, 140]);
  } catch {
    /* not supported */
  }
  if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && document.visibilityState !== 'visible') {
    try {
      new Notification(`@${inbox.handle} · Voxro`, { body: line });
    } catch {
      /* Android WebView: constructor not allowed */
    }
  }
}

// ─── public API ────────────────────────────────────────────────────────────────────────────────
/** Starts listening for an inbox (call from a click). Resolves once the relay loop is running. */
export async function startAlerts(inbox: InboxView, line: (n: Notice) => string): Promise<void> {
  if (listeners.has(inbox.id)) return;
  unlockAudio();
  if (typeof Notification !== 'undefined' && Notification.permission === 'default') void Notification.requestPermission().catch(() => {});
  const stop = await listenNotifications(
    inbox,
    (n) => raise(inbox, n, line(n)),
    (s, d) => {
      const cur = listeners.get(inbox.id);
      if (!cur) return;
      setListener(inbox.id, { ...cur, status: s === 'error' ? 'retrying' : s === 'stopped' ? 'stopped' : 'listening', detail: d ?? '' });
    },
  );
  setListener(inbox.id, { stop, status: 'listening', detail: '' });
}

export function stopAlerts(inboxId: number) {
  listeners.get(inboxId)?.stop();
  setListener(inboxId, null);
}

export function dismissAlert(ticketId?: number) {
  alerts = ticketId === undefined ? [] : alerts.filter((a) => a.ticketId !== ticketId);
  emit();
  badgeTitle();
}

/** Test hook and demo: raise a local alert without a relay notice. */
export function demoAlert(inbox: InboxView, line: string) {
  unlockAudio();
  raise(inbox, { v: 1, kind: 'voxro.notice/v1', chainId: 196, escrow: '0x0', inboxId: inbox.id, ticketId: -Date.now(), token: inbox.token, amount: inbox.basePrice.toString(), deadline: 0 } as Notice, line);
}

export const useListener = (inboxId: number) => useSyncExternalStore(subscribe, () => listeners.get(inboxId));
export const useAlerts = () => useSyncExternalStore(subscribe, () => alerts);
