import { MACHINE_POLICIES, SNAKE_RIVER_HAULING_POLICY } from '../config/catalog'

export default function MachinePolicies({ compact = false, slug }: { compact?: boolean; slug?: string }) {
  const policies =
    slug === 'flatbed-16'
      ? MACHINE_POLICIES.map((item) =>
          item.title === 'Hauling' ? { ...item, copy: SNAKE_RIVER_HAULING_POLICY } : item,
        )
      : MACHINE_POLICIES

  return (
    <div className={`machine-policies${compact ? ' is-compact' : ''}`}>
      {policies.map((item) => (
        <p key={item.title}>
          <strong>{item.title}.</strong> {item.copy}
        </p>
      ))}
    </div>
  )
}
