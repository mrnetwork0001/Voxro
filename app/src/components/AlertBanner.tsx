import { dismissAlert, useAlerts } from '../chain/alerts.ts';
import { fmtMoney } from '../format.ts';
import { useI18n } from '../i18n.tsx';
import { href } from '../router.ts';
import type { Token } from '../model.ts';

/** Paid-message alerts from TapeRelay, shown on every page of the app (see chain/alerts.ts). */
export function AlertBanner() {
  const { t } = useI18n();
  const alerts = useAlerts();
  if (!alerts.length) return null;
  return (
    <div className="alert-stack" role="status" aria-live="polite">
      {alerts.slice(0, 3).map((a) => (
        <div key={a.ticketId} className="alert-card">
          <span className="dot live" />
          <div className="alert-main">
            <div className="alert-title">{a.ticketId < 0 ? t('relay.test.title') : t('alert.title', { handle: a.handle })}</div>
            <div className="small muted mono">
              {a.ticketId < 0 ? t('relay.test.line') : `#${a.ticketId}`} · {fmtMoney(a.token as Token, BigInt(a.amount))}
            </div>
          </div>
          <a className="btn sm signal" href={href('inbox')} onClick={() => dismissAlert(a.ticketId)}>
            {t('alert.open')}
          </a>
          <button type="button" className="copy" aria-label={t('alert.dismiss')} onClick={() => dismissAlert(a.ticketId)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
