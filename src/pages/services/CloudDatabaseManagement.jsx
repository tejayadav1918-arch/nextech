import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { Topology } from '../../components/service/Visuals'

const s = getService('cloud-database-management')

export default function CloudDatabaseManagement() {
  return (
    <>
      <section className="bg-gradient-to-br from-mint via-mint/40 to-paper pb-16 pt-32">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]"><HeroCopy s={s} /><Topology /></div>
      </section>
      <Overview s={s} />
      <Features s={s} variant="bento" />
      <Process s={s} variant="cards" />
      <Benefits s={s} />
      <TechStrip s={s} />
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
