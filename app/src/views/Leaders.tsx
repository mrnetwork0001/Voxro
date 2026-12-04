/**
 * Reply leaderboard: every inbox ranked by its public onchain reply record (VoxroEscrow keeps answered,
 * refunded and total reply seconds per inbox). Nothing here is computed off chain except the ordering.
 */
import { Badge, Empty, Kicker, Panel, Stat } from '../components/ui.tsx';
import { fmtDuration, fmtMoney } from '../format.ts';
import { Intro } from '../help.tsx';
import { useI18n } from '../i18n.tsx';
import { href } from '../router.ts';
import { useInboxState } from '../backend.ts';
import type { InboxView } from '../model.ts';
import { DeploymentNote } from './DeploymentNote.tsx';

export interface Ranked {
  inbox: InboxView;
  total: number;
  /** answered / (answered + expired), 0..1 */
  rate: number;
}

/** Rank: reply rate, then more answered, then faster average reply. Inboxes with no record go last, unranked. */
export function rankInboxes(inboxes: InboxView[]): { ranked: Ranked[]; fresh: InboxView[] } {
  const ranked: Ranked[] = [];
  const fresh: InboxView[] = [];
  for (const inbox of inboxes) {
    const total = inbox.replies + inbox.refunded;
    if (total === 0) fresh.push(inbox);
    else ranked.push({ inbox, total, rate: inbox.replies / total });
  }
  ranked.sort((a, b) => b.rate - a.rate || b.inbox.replies - a.inbox.replies || (a.inbox.avgReplySeconds ?? Infinity) - (b.inbox.avgReplySeconds ?? Infinity) || a.inbox.id - b.inbox.id);
  fresh.sort((a, b) => a.id - b.id);
  return { ranked, fresh };
}

function RateBar({ rate }: { rate: number }) {
  const pct = Math.round(rate * 100);
  const tone = rate >= 0.8 ? 'var(--ok)' : rate >= 0.5 ? 'var(--warn)' : 'var(--bad)';
  return (
    <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
      <div style={{ flex: 1, minWidth: 70, height: 6, borderRadius: 3, background: 'var(--rule)', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: tone }} />
      </div>
      <span className="mono small" style={{ minWidth: 38, textAlign: 'right' }}>{pct}%</span>
    </div>
  );
}

const medal = (i: number) => (i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`);

export function Leaders(_: { arg: string }) {
  const { t, lang } = useI18n();
  const state = useInboxState();
  const { ranked, fresh } = rankInboxes(state.inboxes);
  const answered = state.inboxes.reduce((a, i) => a + i.replies, 0);
  const expired = state.inboxes.reduce((a, i) => a + i.refunded, 0);
  const fastest = ranked.filter((r) => r.inbox.avgReplySeconds !== null).sort((a, b) => a.inbox.avgReplySeconds! - b.inbox.avgReplySeconds!)[0];

  return (
    <>
      <section className="hero">
        <Kicker signal>{t('lead.kicker')}</Kicker>
        <h1 className="mt-s">{t('lead.h1')}</h1>
        <p className="lede mt-s">{t('lead.lede')}</p>
      </section>

      <Intro page="leaders" />
      <DeploymentNote />

      <div className="grid cols-4 mt">
        <Stat label={t('lead.ranked')} value={ranked.length} sub={t('lead.ranked.sub', { n: fresh.length })} />
        <Stat label={t('lead.answered')} value={answered} sub={t('lead.expired', { n: expired })} tone="ok" />
        <Stat label={t('lead.rate')} value={answered + expired ? `${Math.round((answered / (answered + expired)) * 100)}%` : '—'} sub={t('lead.rate.sub')} />
        <Stat label={t('lead.fastest')} value={fastest ? `@${fastest.inbox.handle}` : '—'} sub={fastest ? t('lead.fastest.sub', { avg: fmtDuration(Math.round(fastest.inbox.avgReplySeconds!), lang) }) : t('lead.none')} tone={fastest ? 'signal' : undefined} />
      </div>

      <Panel className="mt" kicker={t('lead.board.kicker')} title={t('lead.board')}>
        {!state.loaded ? (
          <Empty>{t('lead.loading')}</Empty>
        ) : ranked.length === 0 ? (
          <Empty>{t('lead.none')}</Empty>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>{t('lead.col.rank')}</th>
                  <th>{t('lead.col.inbox')}</th>
                  <th style={{ minWidth: 150 }}>{t('lead.col.rate')}</th>
                  <th className="num">{t('lead.col.answered')}</th>
                  <th className="num">{t('lead.col.expired')}</th>
                  <th className="num">{t('lead.col.avg')}</th>
                  <th className="num">{t('lead.col.price')}</th>
                  <th className="num">{t('lead.col.earned')}</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map((r, i) => (
                  <tr key={r.inbox.id} className="click" onClick={() => (location.hash = `#/@${r.inbox.handle}`)}>
                    <td className="mono">{medal(i)}</td>
                    <td>
                      <a href={`#/@${r.inbox.handle}`} className="mono">@{r.inbox.handle}</a>
                      {r.inbox.memberContainers.length > 1 && <> <Badge>{t('lead.team', { n: r.inbox.memberContainers.length })}</Badge></>}
                      {!r.inbox.active && <> <Badge tone="warn">{t('lead.paused')}</Badge></>}
                    </td>
                    <td><RateBar rate={r.rate} /></td>
                    <td className="num">{r.inbox.replies}</td>
                    <td className="num">{r.inbox.refunded}</td>
                    <td className="num">{r.inbox.avgReplySeconds === null ? '—' : fmtDuration(Math.round(r.inbox.avgReplySeconds), lang)}</td>
                    <td className="num">{fmtMoney(r.inbox.token, r.inbox.basePrice)}</td>
                    <td className="num">{fmtMoney(r.inbox.token, r.inbox.earned)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {fresh.length > 0 && (
        <Panel className="mt" kicker={t('lead.fresh.kicker')} title={t('lead.fresh')}>
          <div className="row">
            {fresh.map((i) => (
              <a key={i.id} className="btn ghost sm" href={`#/@${i.handle}`}>@{i.handle} · {fmtMoney(i.token, i.basePrice)}</a>
            ))}
          </div>
          <p className="small muted mt-s">{t('lead.fresh.hint')}</p>
        </Panel>
      )}

      <div className="actions mt">
        <a className="btn signal" href={href('start')}>{t('lead.cta.join')}</a>
        <a className="btn" href={href('directory')}>{t('lead.cta.send')}</a>
      </div>
    </>
  );
}
