import { PRESET_NAMES } from '@voxro/sdk';
import { useMemo, useState } from 'react';
import { useNow } from '../chain/hooks.ts';
import { Addr, Badge, Button, Empty, Note, Panel, Segmented, Stat } from '../components/ui.tsx';
import { DEPLOYED } from '../config.ts';
import { fmtCountdown, fmtMoney, fmtTime } from '../format.ts';
import { H, Intro } from '../help.tsx';
import { useI18n, type MsgKey } from '../i18n.tsx';
import { TIER_MULT } from '../circuits/catalog.ts';
import { backend, useInboxState } from '../backend.ts';
import type { InboxView, TicketView } from '../model.ts';
import { DeploymentNote } from './DeploymentNote.tsx';
import { InboxSettings } from './InboxSettings.tsx';
import { RelayPanel } from './RelayPanel.tsx';
import { useWallet } from '../wallet/wallet.tsx';
import { href } from '../router.ts';
import { ProfileLink } from '../components/ProfileLink.tsx';
import { MIN_REPLY_SECONDS, SOON_SECONDS } from '../chain/escrow.ts';

type Tab = 'inbox' | 'outbox';

function StatusBadge({ s }: { s: TicketView['status'] }) {
  const { t } = useI18n();
  return <Badge tone={s === 'Pending' ? 'warn' : s === 'Claimed' ? 'ok' : 'neutral'}>{s === 'Pending' ? t('c.pending') : s === 'Claimed' ? t('c.claimed') : t('c.refunded')}</Badge>;
}

/** Which member of the inbox's team a container is (members are numbered in the escrow's order). */
const memberIndex = (inbox: InboxView, container: string) => inbox.memberContainers.findIndex((c) => c.toLowerCase() === container.toLowerCase());

function MemberTag({ inbox, container }: { inbox: InboxView; container: string }) {
  const { t } = useI18n();
  const k = memberIndex(inbox, container);
  return (
    <span className="row" style={{ gap: 6 }}>
      <Badge tone={k === 0 ? 'signal' : 'neutral'}>{k < 0 ? t('team.former') : k === 0 ? t('team.primary') : t('team.member', { n: k + 1 })}</Badge>
      <Addr value={container} />
    </span>
  );
}

/** The team behind an inbox: every member container, and how many paid messages each one answered. */
function TeamPanel({ inbox, tickets }: { inbox: InboxView; tickets: TicketView[] }) {
  const { t } = useI18n();
  const answeredBy = new Map<string, number>();
  for (const x of tickets) if (x.status === 'Claimed' && x.reply?.from) answeredBy.set(x.reply.from.toLowerCase(), (answeredBy.get(x.reply.from.toLowerCase()) ?? 0) + 1);
  const waiting = tickets.filter((x) => x.status === 'Pending' && !x.reply).length;
  return (
    <Panel kicker={t('team.kicker')} title={inbox.memberContainers.length > 1 ? t('team.title', { n: inbox.memberContainers.length }) : t('team.solo')}>
      <div className="list">
        {inbox.memberContainers.map((c, k) => (
          <div key={c} className="row between" style={{ padding: '8px 0' }}>
            <span className="row" style={{ gap: 8 }}>
              <Badge tone={k === 0 ? 'signal' : 'neutral'}>{k === 0 ? t('team.primary') : t('team.member', { n: k + 1 })}</Badge>
              <Addr value={c} />
            </span>
            <span className="mono small">{t('team.answered', { n: answeredBy.get(c.toLowerCase()) ?? 0 })}</span>
          </div>
        ))}
      </div>
      <p className="small muted mt-s">{inbox.memberContainers.length > 1 ? t('team.hint', { n: waiting }) : t('team.soloHint')}</p>
    </Panel>
  );
}

type Triage = 'all' | 'waiting' | 'answered' | 'closed';
const triageOf = (x: TicketView): Exclude<Triage, 'all'> => (x.status === 'Pending' ? (x.reply ? 'answered' : 'waiting') : x.status === 'Claimed' ? 'answered' : 'closed');

function InboxTicket({ ticket, inbox, now }: { ticket: TicketView; inbox: InboxView; now: number }) {
  const { t, lang } = useI18n();
  const state = useInboxState();
  const [open, setOpen] = useState<{ subject: string; body: string } | null>(null);
  const [text, setText] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const verify = ticket.reply ? backend.verifyClaim(state, ticket) : null;
  const remaining = ticket.deadline - now;
  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setErr(null);
    try {
      await fn();
    } catch (e) {
      setErr(e instanceof Error ? e.message.slice(0, 200) : String(e));
    } finally {
      setBusy(false);
    }
  };
  const decrypt = () =>
    run(async () => {
      const d = await backend.openEnvelope(ticket, inbox);
      setOpen(d.kind === 'message' ? { subject: d.subject, body: d.body } : { subject: '', body: JSON.stringify(d.value) });
    });
  return (
    <div className="stack" style={{ padding: '14px 0' }}>
      <div className="row between">
        <div className="row">
          <strong>#{ticket.id}</strong>
          <Addr value={ticket.sender} />
          <Badge>{ticket.lane === 'guest' ? t('c.lane.guest') : t('c.lane.container')}</Badge>
          <StatusBadge s={ticket.status} />
          <a className="btn ghost sm" href={href('receipt', String(ticket.id))}>{t('receipt.button')}</a>
        </div>
        <div className="row">
          <span className={`display sm tier-${ticket.tier}`}>{fmtMoney(ticket.token, ticket.amount)}</span>
          <span className="small muted">{TIER_MULT[ticket.tier]}</span>
        </div>
      </div>
      <div className="row small muted">
        <span>
          {t('c.deadline')}: {fmtTime(ticket.deadline)}
        </span>
        <span className={remaining <= 0 ? 'bad' : remaining < 3600 ? 'warn' : ''}>
          {ticket.status === 'Pending' ? fmtCountdown(remaining, lang) : ''}
        </span>
      </div>
      {!open ? (
        <div className="row">
          <Button size="sm" onClick={() => void decrypt()} disabled={busy}>
            {busy ? <span className="spin" /> : null} {t('inbox.decrypt')}
          </Button>
          <span className="mono small muted">
            {(ticket.envelope.length - 2) / 2} B {t('inbox.sealed')}
          </span>
          {err && <span className="bad small">{err}</span>}
        </div>
      ) : (
        <div className="note ok">
          <div className="kicker">{t('inbox.decrypted')}</div>
          {open.subject && <div style={{ fontWeight: 600, marginTop: 4 }}>{open.subject}</div>}
          <div style={{ whiteSpace: 'pre-wrap', marginTop: 4 }}>{open.body}</div>
        </div>
      )}
      {ticket.status === 'Pending' && !ticket.reply && ticket.lane === 'container' && <Note>{t('inbox.containerReply')}</Note>}
      {ticket.status === 'Pending' && !ticket.reply && ticket.lane === 'guest' && (
        <div className="stack">
          {remaining > 0 && remaining < Math.min(SOON_SECONDS, (ticket.deadline - ticket.createdAt) / 4) && <Note tone="warn">{t('inbox.soon')}</Note>}
          <textarea className="input" style={{ minHeight: 70 }} placeholder={t('inbox.reply')} value={text} maxLength={4000} onChange={(e) => setText(e.target.value)} />
          <div className="row">
            <Button
              variant="signal"
              size="sm"
              disabled={text.trim().length === 0 || remaining < MIN_REPLY_SECONDS || busy}
              onClick={() =>
                void run(async () => {
                  // reply and claim in one flow: the claim follows the moment the reply is mined
                  await backend.answer(ticket.id, text);
                  setText('');
                })
              }
            >
              {busy ? <span className="spin" /> : null} {t('inbox.answer')}
            </Button>
            <span className="small muted">DeWebHub.send(to = replyTarget, ref = expectedReplyRef, payload)</span>
            <Button size="sm" variant="ghost" disabled={busy} onClick={() => void run(() => backend.decline(ticket.id))}>
              {t('inbox.decline')}
            </Button>
          </div>
          {err && <span className="bad small">{err}</span>}
        </div>
      )}
      {ticket.reply && verify && (
        <div className="stack">
          <div className="note">
            <div className="kicker">{t('inbox.replySent')}</div>
            <dl className="kv mt-s">
              <dt>{t('inbox.hubEntry')}</dt>
              <dd className="mono">
                i = {ticket.reply.inboxIndex} · {fmtTime(ticket.reply.timestamp)}
              </dd>
              {ticket.reply.from && (
                <>
                  <dt>{t('team.by')}</dt>
                  <dd>
                    <MemberTag inbox={inbox} container={ticket.reply.from} />
                  </dd>
                </>
              )}
              <dt>digest</dt>
              <dd>
                <Addr value={ticket.reply.digest} />
              </dd>
              <dt>payload</dt>
              <dd className="mono">{(ticket.reply.payload.length - 2) / 2} B {t('inbox.sealedToSender')}</dd>
            </dl>
          </div>
          <div>
            <div className="kicker">{t('inbox.verify')}</div>
            {verify.checks.map((c) => (
              <div key={c.key} className="check-row">
                <span className={`mark ${c.ok ? 'ok' : 'bad'}`}>{c.ok ? '✓' : '✗'}</span>
                <span>{t(`inbox.check.${c.key}`)}</span>
                <span className="mono muted small">{c.detail}</span>
              </div>
            ))}
          </div>
          {ticket.status === 'Pending' ? (
            <div className="row">
              <Button
                variant="signal"
                size="sm"
                disabled={!verify.ok || busy}
                onClick={() => void run(() => backend.claim(ticket.id))}
              >
                {busy ? <span className="spin" /> : null} {t('inbox.tap2')}
              </Button>
              <span className="small muted">{t('inbox.claimNow')}</span>
            </div>
          ) : (
            ticket.payout && (
              <div className="row">
                <Badge tone="ok">
                  {t('inbox.paid')} {fmtMoney(ticket.token, ticket.payout.recipient)}
                </Badge>
                <Badge>
                  {t('inbox.fee')} {fmtMoney(ticket.token, ticket.payout.protocol)}
                </Badge>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

function OutboxTicket({ ticket, inbox, now }: { ticket: TicketView; inbox: InboxView; now: number }) {
  const { t, lang } = useI18n();
  const [text, setText] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const remaining = ticket.deadline - now;
  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setErr(null);
    try {
      await fn();
    } catch (e) {
      setErr(e instanceof Error ? e.message.slice(0, 200) : String(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="stack" style={{ padding: '14px 0' }}>
      <div className="row between">
        <div className="row">
          <strong>#{ticket.id}</strong>
          <span>→ @{inbox.handle}</span>
          <Badge>{ticket.lane === 'guest' ? t('c.lane.guest') : t('c.lane.container')}</Badge>
          <StatusBadge s={ticket.status} />
          <a className="btn ghost sm" href={href('receipt', String(ticket.id))}>{t('receipt.button')}</a>
        </div>
        <span className={`display sm tier-${ticket.tier}`}>{fmtMoney(ticket.token, ticket.amount)}</span>
      </div>
      <div className="row small muted">
        <span>
          {t('c.deadline')}: {fmtTime(ticket.deadline)}
        </span>
        {ticket.status === 'Pending' && <span className={remaining <= 0 ? 'bad' : ''}>{fmtCountdown(remaining, lang)}</span>}
      </div>
      <div className="row">
        {ticket.reply && (
          <Button
            size="sm"
            disabled={busy}
            onClick={() =>
              void run(async () => {
                const d = await backend.openReply(ticket);
                setText(d && d.kind === 'message' ? d.body : '—');
              })
            }
          >
            {t('inbox.readReply')}
          </Button>
        )}
        {ticket.status === 'Pending' && !ticket.reply && (
          <Button size="sm" disabled={remaining > 0 || busy} title={t('inbox.refundHint')} onClick={() => void run(() => backend.refundExpired(ticket.id))}>
            {busy ? <span className="spin" /> : null} {t('inbox.refund')}
          </Button>
        )}
        {err && <span className="bad small">{err}</span>}
      </div>
      {text !== null && (
        <div className="note ok">
          <div className="kicker">{t('inbox.readReply')}</div>
          <div style={{ whiteSpace: 'pre-wrap', marginTop: 4 }}>{text}</div>
        </div>
      )}
    </div>
  );
}

function PublishKey({ inbox }: { inbox: InboxView }) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  return (
    <div className="stack mt-s">
      <Note tone="warn">{t('inbox.noKeyNote')}</Note>
      <div className="row">
        <Button
          variant="signal"
          size="sm"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            setErr(null);
            backend
              .publishInboxKey(inbox)
              .catch((e: unknown) => setErr(e instanceof Error ? e.message.slice(0, 200) : String(e)))
              .finally(() => setBusy(false));
          }}
        >
          {busy ? <span className="spin" /> : null} {t('inbox.publishKey')}
        </Button>
        {err && <span className="bad small">{err}</span>}
      </div>
    </div>
  );
}

export function Inbox({ arg }: { arg: string }) {
  const { t } = useI18n();
  const state = useInboxState();
  const w = useWallet();
  const [picked, setPicked] = useState<Tab | null>(arg === 'outbox' ? 'outbox' : arg === 'inbox' ? 'inbox' : null);
  const [inboxId, setInboxId] = useState<number | null>(null);
  const now = useNow();
  const me = w.address?.toLowerCase();
  const owned = me ? state.inboxes.filter((i) => i.owner.toLowerCase() === me) : [];
  const inbox = owned.find((i) => i.id === inboxId) ?? owned[0];
  const inboxTickets = useMemo(() => state.tickets.filter((x) => x.inboxId === inbox?.id).sort((a, b) => (a.status === 'Pending' ? -1 : 1) - (b.status === 'Pending' ? -1 : 1) || b.id - a.id), [state.tickets, inbox?.id]);
  const outbox = useMemo(() => (me ? state.tickets.filter((x) => x.sender.toLowerCase() === me).sort((a, b) => b.id - a.id) : []), [state.tickets, me]);
  // a wallet that only sends (no inbox of its own) lands on its Outbox unless it picked a tab
  const tab: Tab = picked ?? (owned.length === 0 && outbox.length > 0 ? 'outbox' : 'inbox');
  const [triage, setTriage] = useState<Triage>('all');
  const setTab = (x: Tab) => {
    setPicked(x);
    history.replaceState(null, '', href('inbox', x));
  };

  return (
    <>
      <div className="row between mb">
        <div>
          <div className="kicker">{t('nav.inbox')}</div>
          <h2>{tab === 'inbox' ? t('inbox.title') : t('inbox.outbox')}</h2>
        </div>
        <div className="row">
          <Segmented
            value={tab}
            options={[
              { id: 'inbox', label: t('inbox.title') },
              { id: 'outbox', label: t('inbox.outbox') },
            ]}
            onChange={setTab}
          />
        </div>
      </div>
      <Intro page="inbox" />
      <DeploymentNote />
      {DEPLOYED && !w.address && <Note tone="warn">{t('chain.connectToRead')}</Note>}
      {DEPLOYED && w.address && state.loaded && tab === 'inbox' && owned.length === 0 && (
        <Note>
          {t('chain.noOwnedInbox')}{' '}
          <a className="btn sm signal" href={href('start')} style={{ marginLeft: 8 }}>
            {t('nav.start')}
          </a>
          {outbox.length > 0 && (
            <button className="btn sm" style={{ marginLeft: 8 }} onClick={() => setTab('outbox')}>
              {t('inbox.outbox')} ({outbox.length})
            </button>
          )}
        </Note>
      )}

      {tab === 'inbox' && inbox && (
        <div className="grid side mt">
          <div className="stack">
            <Panel kicker={t('inbox.pickInbox')} info={<H k="inbox.pickInbox" />} title={`@${inbox.handle}`} right={<Badge tone="signal">{PRESET_NAMES[inbox.preset]}</Badge>}>
              <select className="input" value={inbox.id} onChange={(e) => setInboxId(Number(e.target.value))}>
                {owned.map((i) => (
                  <option key={i.id} value={i.id}>
                    @{i.handle} · {PRESET_NAMES[i.preset]}
                  </option>
                ))}
              </select>
              <ProfileLink handle={inbox.handle} />
              <div className="grid cols-2 mt-s">
                <Stat label={t('inbox.queueNow')} info={<H k="inbox.queueNow" />} value={`Q = ${inbox.latch}`} sub={`latchState 0x0${inbox.latch}`} />
                <Stat label={t('inbox.earned')} info={<H k="inbox.earned" />} value={fmtMoney(inbox.token, inbox.earned)} sub={`${inbox.replies} replies`} tone="ok" />
              </div>
              <dl className="kv mt-s">
                <dt>container</dt>
                <dd>
                  <Addr value={inbox.container} />
                </dd>
                <dt>X25519 key</dt>
                <dd>{inbox.publicKey === '0x' ? <Badge tone="warn">{t('inbox.noKey')}</Badge> : <Addr value={inbox.publicKey} />}</dd>
              </dl>
              {inbox.publicKey === '0x' && <PublishKey inbox={inbox} />}
            </Panel>
            <TeamPanel inbox={inbox} tickets={inboxTickets} />
            <RelayPanel key={`relay-${inbox.id}`} inbox={inbox} />
            <InboxSettings key={inbox.id} inbox={inbox} />
          </div>
          <Panel className="flush">
            {inboxTickets.length > 0 && (
              <div style={{ padding: '12px 16px 0' }}>
                <Segmented
                  value={triage}
                  options={(['all', 'waiting', 'answered', 'closed'] as const).map((id) => ({ id, label: `${t(`team.f.${id}` as MsgKey)} · ${id === 'all' ? inboxTickets.length : inboxTickets.filter((x) => triageOf(x) === id).length}` }))}
                  onChange={setTriage}
                />
              </div>
            )}
            <div className="list" style={{ padding: '0 16px' }}>
              {inboxTickets.length === 0 && <Empty>{t('inbox.empty')}</Empty>}
              {inboxTickets.filter((x) => triage === 'all' || triageOf(x) === triage).map((x) => (
                <InboxTicket key={x.id} ticket={x} inbox={inbox} now={now} />
              ))}
            </div>
          </Panel>
        </div>
      )}

      {tab === 'outbox' && w.address && (
        <Panel className="flush mt">
          <div className="list" style={{ padding: '0 16px' }}>
            {outbox.length === 0 && <Empty>{t('inbox.empty')}</Empty>}
            {outbox.map((x) => {
              const ib = state.inboxes.find((i) => i.id === x.inboxId);
              return ib ? <OutboxTicket key={x.id} ticket={x} inbox={ib} now={now} /> : null;
            })}
          </div>
        </Panel>
      )}
    </>
  );
}
