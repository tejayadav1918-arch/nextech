import { ArrowRightLeft, ChartColumn, Database, HardDriveUpload, Server, ShieldCheck, Workflow } from 'lucide-react'

const icons = { ArrowRightLeft, ChartColumn, Database, HardDriveUpload, Server, ShieldCheck, Workflow }

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] ?? Database
  return <Cmp aria-hidden="true" {...props} />
}
