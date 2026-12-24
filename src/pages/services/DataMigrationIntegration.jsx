import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { Migration } from '../../components/service/Visuals'

const s = getService('data-migration-integration')

export default function DataMigrationIntegration() {
  return (
    <>
      <section className="bg-[linear-gradient(105deg,#FFDAB9_0%,#FFFDF8_50%,#2DD4BF_130%)] pb-16 pt-32">
        <div className="wrap"><HeroCopy s={s} /><div className="ml-auto mt-4 max-w-2xl lg:-mt-40 lg:max-w-lg"><Migration /></div></div>
      </section>
      <Overview s={s} flip />
      <Process s={s} variant="timeline" />
      <div className="pt-24"><Features s={s} variant="mosaic" title="How we keep data intact" /></div>
      <TechStrip s={s} />
      <Benefits s={s} variant="big" />
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
