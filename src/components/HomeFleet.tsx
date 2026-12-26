import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FLEET, SITE_PHONE_TEL_URI, formatUsd } from '../config/site'
import { fleetWeekRate } from '../config/catalog'
import { useAvailabilityLabel } from '../lib/booking'
import ReserveButton from './ReserveButton'

const HOME_FLEET_SLUGS = [
  'skid-steer',
  'excavator',
  'z-boom',
  'trench-roller',
  'plate-wacker',
  'power-trowel',
  'concrete-saw',
  'texas-fresno',
  'knee-boards',
  'finishing-tools',
  'tilt-deck',
  'dump-trailer',
  'flatbed-16',
  'lawn-vacuum',
] as const

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'earthmoving', label: 'Earthmoving' },
  { id: 'lifts', label: 'Lifts' },
  { id: 'compaction', label: 'Compaction' },
  { id: 'concrete', label: 'Concrete' },
  { id: 'trailers', label: 'Trailers' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

const HOME_FLEET = HOME_FLEET_SLUGS.map((slug) => FLEET.find((item) => item.slug === slug)).filter(
  (item): item is (typeof FLEET)[number] => Boolean(item)
)

function matchesFilter(item: (typeof FLEET)[number], filter: FilterId) {
  if (filter === 'all') return true
  if (filter === 'earthmoving') return item.slug === 'skid-steer' || item.slug === 'excavator'
  if (filter === 'lifts') return item.slug === 'z-boom'
  if (filter === 'compaction') return item.slug === 'trench-roller' || item.slug === 'plate-wacker'
  if (filter === 'trailers') return item.groups.some((group) => group === 'trailers')
  return item.groups.some((group) => group === 'concrete')
}

function FleetStatus({ slug }: { slug: string }) {
  const label = useAvailabilityLabel(slug)
  const text = !label || label === 'Call for dates' ? 'Call to confirm' : 'Available'
  return <span className="badge badge-status">{text}</span>
}

export default function HomeFleet() {
  const [filter, setFilter] = useState<FilterId>('all')
  const machines = useMemo(() => HOME_FLEET.filter((item) => matchesFilter(item, filter)), [filter])

  return (
    <div className="home-fleet-browse">
      <div className="browse-tags home-fleet-tabs" role="group" aria-label="Filter fleet">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`filter-tag${filter === item.id ? ' is-active' : ''}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="equip-grid is-grid">
        {machines.map((item) => {
          const week = fleetWeekRate(item)
          return (
            <article className="equip-card home-fleet-item" key={item.slug}>
              <div className={`equip-card-media${item.fit === 'contain' ? ' is-contain' : ''}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  style={{ objectFit: item.fit, objectPosition: item.imagePosition }}
                />
                <div className="equip-badges">
                  <FleetStatus slug={item.slug} />
                </div>
              </div>
              <div className="equip-card-copy">
                <h3>
                  <Link href={`/equipment/${item.groups[0]}/${item.slug}/`}>{item.name}</Link>
                </h3>
                <p className="home-fleet-price">
                  {item.dailyRate == null ? '$[PLACEHOLDER] / day' : `${formatUsd(item.dailyRate)} / day`}
                  {item.dailyRate == null ? ' · $[PLACEHOLDER] / week' : week == null ? null : ` · ${formatUsd(week)} / week`}
                  {` · ${item.deposit == null ? '$[PLACEHOLDER]' : formatUsd(item.deposit)} deposit hold`}
                </p>
                <ul className="home-fleet-specs">
                  {item.specs.slice(0, 3).map((spec) => (
                    <li key={spec.label}>
                      <span>{spec.label}</span>
                      <strong>{spec.value}</strong>
                    </li>
                  ))}
                </ul>
                <div className="equip-card-actions">
                  <ReserveButton slug={item.slug} className="btn-primary">
                    Check availability
                  </ReserveButton>
                  <a className="btn-secondary" href={SITE_PHONE_TEL_URI}>
                    Call to reserve
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
