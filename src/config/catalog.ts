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
  'Minimum 3/4-ton truck (2500/250/2500HD) required to haul machines. Trailer GVWR: [PLACEHOLDER]. Hitch/coupler: [PLACEHOLDER]. Brake controller: [PLACEHOLDER].'
export const FUEL_POLICY =
  'Machines go out full of fuel and must return full. Otherwise, the renter is charged the fuel difference and additional fees may apply.'
export const CLEANING_POLICY =
  'Machines must return as clean as they left, or a separate $150 cleaning surcharge applies.'
export const HOUR_METER_POLICY =
  '10 hours per day included. Weekly hour allowance: [PLACEHOLDER]. Overage rate: [PLACEHOLDER].'
export const INSURANCE_POLICY =
  'Homeowners can add insurance for a small fee. Homeowner waiver fee: [PLACEHOLDER]. Deductible: [PLACEHOLDER]. Exclusions: [PLACEHOLDER]. Commercial COI coverage limits: [PLACEHOLDER]. Loss-payee wording: [PLACEHOLDER].'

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
