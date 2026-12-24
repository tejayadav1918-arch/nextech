import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { StorageLayers } from '../../components/service/Visuals'

const s = getService('cloud-data-storage-backup')

export default function CloudDataStorageBackup() {
  return (
    <>
      <section className="rounded-b-[4rem] bg-gradient-to-b from-lavender to-lavender/40 pb-16 pt-32">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2"><div className="order-2 lg:order-1"><StorageLayers /></div><div className="order-1 lg:order-2"><HeroCopy s={s} /></div></div>
      </section>
      <Overview s={s} shape="rounded-t-full rounded-b-[2rem]" />
      <Features s={s} variant="stagger" title="Layers of protection" />
      <Benefits s={s} variant="big" />
      <Process s={s} variant="timeline" />
      <div className="pt-20"><TechStrip s={s} /></div>
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
