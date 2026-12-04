import { useEffect, useState } from 'react';
import { enableNotifications, readChannelRecord, type Notice } from '../chain/relay.ts';
import { demoAlert, startAlerts, stopAlerts, useAlerts, useListener } from '../chain/alerts.ts';
import { Badge, Button, Note, Panel } from '../components/ui.tsx';
import { fmtMoney } from '../format.ts';
import { useI18n } from '../i18n.tsx';
import type { InboxView, Token } from '../model.ts';
import tapeoutMark from '../assets/tapeout-mark.svg';

type Status = 'checking' | 'off' | 'ready' | 'listening' | 'error';

/** TapeRelay (TAP-14) instant notifications for an inbox the connected wallet holds. The listener itself
 *  lives in chain/alerts.ts, so it keeps running (and alerting) after the recipient leaves this page. */
export function RelayPanel({ inbox }: { inbox: InboxView }) {
  const { t } = useI18n();
  const [record, setRecord] = useState<'checking' | 'off' | 'ready'>('checking');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const live = useListener(inbox.id);
  const notices = useAlerts().filter((a) => a.inboxId === inbox.id);
  const container = inbox.memberContainers[0];
  const member = inbox.memberIds[0];
  const status: Status = live ? 'listening' : err ? 'error' : record;
  const detail = live?.status === 'retrying' ? `${t('relay.retrying')}: ${live.detail}` : (live?.detail ?? '');

  useEffect(() => {
    let alive = true;
    if (!container || !member) return;
    readChannelRecord(container, member)
      .then((r) => alive && setRecord(r ? 'ready' : 'off'))
      .catch(() => alive && setRecord('off'));
    return () => {
      alive = false;
    };
  }, [container, member]);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setErr('');
    try {
      await fn();
    } catch (e) {
      setErr(e instanceof Error ? e.message.slice(0, 200) : String(e));
    } finally {
      setBusy(false);
    }
  };
  const line = (n: Pick<Notice, 'ticketId' | 'token' | 'amount'>) => `${t('relay.newMsg')} #${n.ticketId} · ${fmtMoney(n.token as Token, BigInt(n.amount))}`;

  const enable = () =>
    run(async () => {
      await enableNotifications(inbox);
      setRecord('ready');
    });
  const listen = () => run(() => startAlerts(inbox, line));
  const stop = () => stopAlerts(inbox.id);

  return (
    <Panel
      kicker={
        <span className="row" style={{ gap: 6 }}>
          <img src={tapeoutMark} alt="" width={13} height={13} style={{ opacity: 0.85 }} /> TapeRelay · TAP-14
        </span>
      }
      title={t('relay.title')}
      right={<Badge tone={status === 'listening' ? 'ok' : status === 'ready' ? 'signal' : status === 'error' ? 'warn' : undefined}>{t(`relay.s.${status}`)}</Badge>}
    >
      <div className="stack">
        <p className="small muted">{t('relay.lede')}</p>
        {status === 'off' && (
          <div className="row">
            <Button variant="signal" size="sm" disabled={busy} onClick={() => void enable()}>
              {busy ? <span className="spin" /> : null} {t('relay.enable')}
            </Button>
            <span className="small muted">{t('relay.enableHint')}</span>
          </div>
        )}
        {(status === 'ready' || status === 'error') && (
          <div className="row">
            <Button variant="signal" size="sm" disabled={busy} onClick={() => void listen()}>
              {busy ? <span className="spin" /> : null} {t('relay.listen')}
            </Button>
            {status === 'error' && (
              <Button size="sm" disabled={busy} onClick={() => void enable()}>
                {t('relay.republish')}
              </Button>
            )}
          </div>
        )}
        {status === 'listening' && (
          <div className="row between">
            <span className="small">
              <span className="dot live" style={{ marginRight: 8 }} />
              {t('relay.listening')} {detail && <span className="muted">· {detail}</span>}
            </span>
            <span className="row" style={{ gap: 6 }}>
              <Button size="sm" variant="ghost" onClick={() => demoAlert(inbox, t('relay.test.line'))}>
                {t('relay.test')}
              </Button>
              <Button size="sm" variant="ghost" onClick={stop}>
                {t('relay.stop')}
              </Button>
            </span>
          </div>
        )}
        {status === 'error' && err && <Note tone="warn">{err}</Note>}
        {status === 'listening' && <p className="small muted">{t('relay.anyPage')}</p>}
        {notices.length > 0 && (
          <div className="lp-log" style={{ minHeight: 0 }}>
            {notices.map((n) => (
              <div key={n.ticketId}>
                <span className="t">{n.ticketId < 0 ? t('relay.test') : `#${n.ticketId}`}</span>
                {t('relay.newMsg')} · {fmtMoney(n.token as Token, BigInt(n.amount))}
              </div>
            ))}
          </div>
        )}
      </div>
    </Panel>
  );
}
