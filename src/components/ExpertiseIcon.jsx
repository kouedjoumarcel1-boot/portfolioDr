import {
  Wallet, Calculator, HeartPulse, Landmark, Network,
  Activity, Scale, Users, Smartphone, Wrench, ShieldCheck,
} from 'lucide-react'

const icons = {
  wallet: Wallet,
  calculator: Calculator,
  heart: HeartPulse,
  landmark: Landmark,
  network: Network,
  activity: Activity,
  scale: Scale,
  users: Users,
  smartphone: Smartphone,
  wrench: Wrench,
  shield: ShieldCheck,
}

export default function ExpertiseIcon({ name, className = 'w-6 h-6' }) {
  const Icon = icons[name] || Wallet
  return <Icon className={className} />
}