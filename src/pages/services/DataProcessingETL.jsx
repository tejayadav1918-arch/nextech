import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { Pipeline } from '../../components/service/Visuals'

const s = getService('data-processing-etl')

export default function DataProcessingETL() {
  return (
    <>
      <section className="bg-peach/70 pt-32">
        <div className="wrap"><HeroCopy s={s} center /></div>
        <div className="mx-auto mt-10 max-w-3xl translate-y-10 rounded-[2.5rem] bg-paper p-6 shadow-xl shadow-ink/5 max-md:mx-5"><Pipeline /></div>
      </section>
      <div className="pt-10"><Process s={s} variant="stairs" /></div>
      <Overview s={s} flip shape="rounded-[2rem] rounded-l-full" />
      <Features s={s} variant="rows" title="What the pipelines do" />
      <Benefits s={s} variant="panel" />
      <TechStrip s={s} />
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
