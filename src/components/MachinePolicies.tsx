import { MACHINE_POLICIES } from '../config/catalog'

export default function MachinePolicies({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`machine-policies${compact ? ' is-compact' : ''}`}>
      {MACHINE_POLICIES.map((item) => (
        <p key={item.title}>
          <strong>{item.title}.</strong> {item.copy}
        </p>
      ))}
    </div>
  )
}
