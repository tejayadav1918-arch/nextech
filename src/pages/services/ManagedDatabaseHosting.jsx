import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { Rack } from '../../components/service/Visuals'

const s = getService('managed-database-hosting')

export default function ManagedDatabaseHosting() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-l from-coral/55 via-peach/45 to-paper pb-12 pt-32">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.3fr_.7fr]"><HeroCopy s={s} /><Rack /></div>
      </section>
      <Overview s={s} shape="rounded-[2rem] rounded-br-[10rem]" />
      <TechStrip s={s} />
      <div className="pt-24"><Features s={s} variant="grid" title="Included in the hosting service" /></div>
      <Process s={s} variant="stairs" />
      <Benefits s={s} variant="panel" />
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
