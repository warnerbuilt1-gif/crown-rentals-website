import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import ProductGallery from './ProductGallery'
import PriceBlock from './PriceBlock'
import SpecList from './SpecList'
import MachinePolicies from './MachinePolicies'
import { CTA_PRIMARY, CTA_SECONDARY } from '../config/catalog'
import { ATTACHMENTS, EQUIPMENT_CATEGORIES, FLEET, SITE_PHONE_TEL_URI, categoryFromLocation, machineGoodFor, machineInCategory, machineKeySpecs } from '../config/site'
import { useAvailabilityLabel } from '../lib/booking'

type CategoryId = (typeof EQUIPMENT_CATEGORIES)[number]['id']

function MachineKicker({ kicker, slug }: { kicker: string; slug: string }) {
  const label = useAvailabilityLabel(slug)
  return <p className="kicker">{label ? `${kicker} · ${label}` : kicker}</p>
}

function uniqueMachineSpecs(slug: string, specs: readonly { label: string; value: string }[]) {
  const keySpecs = machineKeySpecs(slug)
  const keyValues = new Set(keySpecs.map((spec) => spec.value))
  const drop = new Set<string>()
  for (const spec of keySpecs) {
    if (spec.label === 'Operating weight') drop.add('Weight')
    if (spec.label === 'Horsepower') drop.add('Power')
    if (spec.label === 'Lift capacity') drop.add('Rated capacity')
    if (spec.label === 'Dig depth') drop.add('Dig depth')
    if (spec.label === 'Fuel type' && /hand tool/i.test(spec.value)) drop.add('Power')
  }
  return specs.filter((spec) => !drop.has(spec.label) && !keyValues.has(spec.value))
}

export default function EquipmentDetails({ category, slug, hideDelivery = false }: { category?: string; slug?: string; hideDelivery?: boolean }) {
  const router = useRouter()
  const [tag, setTag] = useState<CategoryId>(category ? (category as CategoryId) : 'all')

  useEffect(() => {
    if (category) {
      setTag(category as CategoryId)
      return
    }
    setTag(categoryFromLocation(router.query.category))
  }, [category, router.asPath, router.query.category])

  const machines = FLEET.filter((item) => (slug ? item.slug === slug : machineInCategory(item.groups, tag)))

  return (
    <div className="detail-stack">
      {machines.map((machine) => (
        <article className="detail-card" id={machine.slug} key={machine.slug}>
          <ProductGallery images={machine.gallery} alt={machine.alt} position={machine.imagePosition} fit={machine.fit} />
          <div className="detail-copy">
            <MachineKicker kicker={machine.kicker} slug={machine.slug} />
            <h2>
              <Link href={`/equipment/${machine.groups[0]}/${machine.slug}/`}>{machine.name}</Link>
            </h2>
            <PriceBlock
              dailyRate={machine.dailyRate}
              deposit={machine.deposit}
              weeklyRate={'weeklyRate' in machine ? machine.weeklyRate : undefined}
              fourWeekRate={'fourWeekRate' in machine ? machine.fourWeekRate : undefined}
              hideDelivery={hideDelivery}
            />
            <div className="hero-actions equip-detail-actions">
              <Link href={`/book/?item=${machine.slug}`} className="btn-primary">
                {CTA_PRIMARY}
              </Link>
              <a href={SITE_PHONE_TEL_URI} className="btn-secondary">
                {CTA_SECONDARY}
              </a>
            </div>
            {machineGoodFor(machine.slug).length > 0 ? (
              <p className="detail-good-for">
                <span>Good for</span>
                {machineGoodFor(machine.slug).join(', ')}
              </p>
            ) : null}
            {'renterNote' in machine && machine.renterNote ? (
              <p className="detail-good-for">
                <span>Note for renters</span>
                {machine.renterNote}
              </p>
            ) : null}
            <SpecList specs={machineKeySpecs(machine.slug)} />
            {machine.slug === 'skid-steer' ? (
              <p className="detail-attach">
                <span>Compatible attachments</span>
                {ATTACHMENTS.map((item, index) => (
                  <span key={item.name}>
                    <Link href="/attachments/">{item.name}</Link>
                    {index < ATTACHMENTS.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </p>
            ) : null}
            <SpecList specs={uniqueMachineSpecs(machine.slug, machine.specs)} />
            <MachinePolicies slug={machine.slug} />
          </div>
        </article>
      ))}
    </div>
  )
}
