import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FLEET, FILTER_TAGS, SITE_PHONE_TEL_URI, categoryFromLocation, machineInCategory } from '../config/site'
import { useAvailabilityLabel } from '../lib/booking'
import Reveal from './Reveal'
import SpecList from './SpecList'
import PriceBlock from './PriceBlock'
import MachinePolicies from './MachinePolicies'
import { CTA_PRIMARY, CTA_SECONDARY } from '../config/catalog'

type FilterId = (typeof FILTER_TAGS)[number]['id']
type ViewMode = 'grid' | 'list'

function EquipmentStatus({ slug }: { slug: string }) {
  const label = useAvailabilityLabel(slug)
  if (!label) return null
  return <span className="badge badge-status">{label}</span>
}

export default function EquipmentBrowse({
  headingId,
  category,
  compact = false,
}: {
  headingId?: string
  category?: string
  compact?: boolean
}) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState<FilterId>(category ? (category as FilterId) : 'all')
  const [view, setView] = useState<ViewMode>('grid')

  useEffect(() => {
    if (category) {
      setTag(category as FilterId)
      return
    }
    setTag(categoryFromLocation(router.query.category))
  }, [category, router.asPath, router.query.category])

  const selectTag = (next: FilterId) => {
    if (router.pathname.startsWith('/equipment')) {
      router.push(next === 'all' ? '/equipment/' : `/equipment/${next}/`)
      return
    }
    setTag(next)
  }

  const prioritizeFirstImage = router.pathname === '/equipment' || router.pathname === '/equipment/'

  const machines = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return FLEET.filter((item) => {
      const matchesTag = machineInCategory(item.groups, tag)
      const haystack = `${item.name} ${item.kicker} ${item.summary} ${item.details}`.toLowerCase()
      const matchesQuery = !needle || haystack.includes(needle)
      return matchesTag && matchesQuery
    })
  }, [query, tag])

  return (
    <div className="browse">
      <div className="browse-toolbar">
        <label className="browse-search">
          <span className="sr-only">Search equipment</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search equipment"
          />
        </label>
        <div className="browse-tags" role="group" aria-label="Filter by type">
          {FILTER_TAGS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-tag${tag === item.id ? ' is-active' : ''}`}
              onClick={() => selectTag(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="browse-views" role="group" aria-label="Layout">
          <button type="button" className={view === 'grid' ? 'is-active' : ''} onClick={() => setView('grid')}>
            Grid
          </button>
          <button type="button" className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')}>
            List
          </button>
        </div>
      </div>

      {machines.length === 0 ? (
        <p className="browse-empty">No machines match that search. Clear the filter or call Neal.</p>
      ) : (
        <div className={`equip-grid is-${view}`} aria-labelledby={headingId}>
          {machines.map((item, index) => (
            <Reveal key={item.slug} delay={Math.min(index, 3) * 40}>
              <article className={`equip-card${compact ? ' is-compact' : ''}`}>
                <div className={`equip-card-media${item.fit === 'contain' ? ' is-contain' : ''}`}>
                  <div className="equip-skeleton-fill" aria-hidden="true" />
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 800px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    priority={prioritizeFirstImage && index === 0}
                    fetchPriority={prioritizeFirstImage && index === 0 ? 'high' : undefined}
                    loading={prioritizeFirstImage && index === 0 ? 'eager' : undefined}
                    style={{ objectFit: item.fit, objectPosition: item.imagePosition }}
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                      const skeleton = event.currentTarget.parentElement?.querySelector('.equip-skeleton-fill')
                      if (skeleton instanceof HTMLElement) skeleton.style.display = 'none'
                    }}
                  />
                  <div className="equip-badges">
                    {item.featured ? <span className="badge badge-featured">Featured</span> : null}
                    <EquipmentStatus slug={item.slug} />
                  </div>
                </div>
                <div className="equip-card-copy">
                  <p className="kicker">{item.kicker}</p>
                  <h3>{item.name}</h3>
                  <PriceBlock
                    dailyRate={item.dailyRate}
                    deposit={item.deposit}
                    weeklyRate={'weeklyRate' in item ? item.weeklyRate : undefined}
                    fourWeekRate={'fourWeekRate' in item ? item.fourWeekRate : undefined}
                    compact
                  />
                  {compact ? null : (
                    <>
                      <SpecList specs={item.specs} limit={4} />
                      <MachinePolicies compact slug={item.slug} />
                      {item.specs.length > 4 ? (
                        <Link className="spec-more" href={`/equipment/#${item.slug}`}>
                          Full specifications
                        </Link>
                      ) : null}
                    </>
                  )}
                  <div className="equip-card-actions">
                    <Link className="btn-primary" href={`/book/?item=${item.slug}`}>
                      {CTA_PRIMARY}
                    </Link>
                    <a className="btn-secondary" href={SITE_PHONE_TEL_URI}>
                      {CTA_SECONDARY}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
