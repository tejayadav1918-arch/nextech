import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { Charts } from '../../components/service/Visuals'

const s = getService('data-analytics-bi')

export default function DataAnalyticsBI() {
  return (
    <>
      <section className="pt-24">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-[3rem] bg-gradient-to-tr from-lime to-mint/60 p-7 sm:p-12 lg:grid-cols-[1fr_1fr]">
            <HeroCopy s={s} /><div className="rotate-2"><Charts /></div>
          </div>
        </div>
      </section>
      <Benefits s={s} />
      <div className="wrap"><hr className="border-ink/10" /></div>
      <Overview s={s} flip shape="rounded-[2rem]" />
      <Features s={s} variant="mosaic" title="What you can ask of it" />
      <Process s={s} variant="zigzag" />
      <div className="pt-20"><TechStrip s={s} /></div>
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
