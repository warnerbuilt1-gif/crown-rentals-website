import {
  ATTACHMENTS,
  FLEET,
  SITE_PHONE_DISPLAY,
  SITE_WEEKLY_DAYS,
  formatUsd,
} from './site'

export const CTA_PRIMARY = 'Book dates'
export const CTA_SECONDARY = `Call or text ${SITE_PHONE_DISPLAY}`
export const CTA_PHOTO = 'Text a photo'

export const HAULING_POLICY =
  'Tow vehicle must be at least 3/4-ton (2500/250/2500HD). Nothing below 3/4-ton. For heavy machines: 14,000 lb GVWR trailer minimum, 2-5/16 in. ball or pintle hitch (match trailer coupler), and working electric brake controller with 7-way plug required.'
export const SNAKE_RIVER_HAULING_POLICY =
  'A half-ton truck is good for this lighter-duty trailer. This trailer cannot haul heavy equipment.'
export const FUEL_POLICY =
  'Machines go out full of fuel and must return full. Otherwise, the renter is charged the fuel difference and additional fees may apply.'
export const CLEANING_POLICY =
  'Machines must return as clean as they left, or a separate $150 cleaning surcharge applies.'
export const HOUR_METER_POLICY =
  '8 hours per day included, 40 hours per week included. Overage billed prorated at 1/8 of the daily rate per extra hour.'
export const INSURANCE_POLICY =
  'Rental insurance for homeowners is available. Contractors and commercial accounts need a COI with $1,000,000 general liability plus rented/leased equipment coverage naming Crown Rentals LLC as Additional Insured and Loss Payee.'

export const MACHINE_POLICIES = [
  { title: 'Hauling', copy: HAULING_POLICY },
  { title: 'Fuel', copy: FUEL_POLICY },
  { title: 'Cleaning', copy: CLEANING_POLICY },
  { title: 'Hour meter', copy: HOUR_METER_POLICY },
  { title: 'Insurance', copy: INSURANCE_POLICY },
] as const

type PricedItem = {
  dailyRate: number | null
  weeklyRate?: number | null
  fourWeekRate?: number | null
  deposit?: number | null
}

export function fleetWeekRate(item: PricedItem) {
  if (item.dailyRate == null) return null
  return item.weeklyRate ?? item.dailyRate * SITE_WEEKLY_DAYS
}

export function fleetFourWeekRate(item: PricedItem) {
  return item.fourWeekRate ?? null
}

export function fleetPriceLine(item: PricedItem) {
  if (item.dailyRate == null) return '$[PLACEHOLDER] / day · $[PLACEHOLDER] / week'
  const week = fleetWeekRate(item)
  return `${formatUsd(item.dailyRate)} / day · ${formatUsd(week ?? 0)} / week`
}

export function fleetDepositLabel(deposit: number | null | undefined) {
  return deposit == null ? 'Call' : formatUsd(deposit)
}

export { ATTACHMENTS, FLEET }
