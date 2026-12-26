import { fleetFourWeekRate, fleetWeekRate } from '../config/catalog'
import { SITE_DELIVERY_LINE, SITE_WEEKLY_DAYS, formatUsd } from '../config/site'

type PriceBlockProps = {
  dailyRate: number | null
  deposit: number | null
  weeklyRate?: number | null
  fourWeekRate?: number | null
  compact?: boolean
  hideDelivery?: boolean
}

export default function PriceBlock({ dailyRate, deposit, weeklyRate, fourWeekRate, compact = false, hideDelivery = false }: PriceBlockProps) {
  if (dailyRate == null) {
    return (
      <div className={`price-block${compact ? ' is-compact' : ''}`}>
        <p className="equip-price">
          <strong>$[PLACEHOLDER]</strong>
          <span> / day</span>
        </p>
        <ul className="price-lines">
          <li>
            <span>Week</span>
            <strong>$[PLACEHOLDER] / week</strong>
          </li>
          <li>
            <span>Deposit hold</span>
            <strong>{deposit == null ? '$[PLACEHOLDER]' : formatUsd(deposit)}</strong>
          </li>
          {compact || hideDelivery ? null : <li className="price-line-rule">{SITE_DELIVERY_LINE}</li>}
        </ul>
        <p className="price-note">
          {compact
            ? 'The deposit is a hold, not part of the rental.'
            : 'The deposit is a card hold and releases when the unit is walked back in.'}
        </p>
      </div>
    )
  }

  const week = fleetWeekRate({ dailyRate, weeklyRate }) ?? dailyRate * SITE_WEEKLY_DAYS
  const resolvedFourWeek = fleetFourWeekRate({ dailyRate, weeklyRate, fourWeekRate })

  return (
    <div className={`price-block${compact ? ' is-compact' : ''}`}>
      <p className="equip-price">
        <strong>{formatUsd(dailyRate)}</strong>
        <span> / day</span>
      </p>
      <ul className="price-lines">
        <li>
          <span>Week</span>
          <strong>{formatUsd(week)} · {SITE_WEEKLY_DAYS} days</strong>
        </li>
        {resolvedFourWeek != null ? (
          <li>
            <span>4 weeks</span>
            <strong>{formatUsd(resolvedFourWeek)}</strong>
          </li>
        ) : null}
        <li>
          <span>Deposit hold</span>
          <strong>{deposit == null ? 'Call' : formatUsd(deposit)}</strong>
        </li>
        {compact || hideDelivery ? null : (
          <li className="price-line-rule">{SITE_DELIVERY_LINE}</li>
        )}
      </ul>
      <p className="price-note">
        {compact
          ? 'The deposit is a hold, not part of the rental.'
          : 'The deposit is a card hold and releases when the unit is walked back in.'}
      </p>
    </div>
  )
}
