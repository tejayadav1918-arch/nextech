import { getService } from '../../data/services'
import { Benefits, Closing, Features, HeroCopy, Overview, Pricing, Process, TechStrip } from '../../components/service/Blocks'
import { AccessRings } from '../../components/service/Visuals'

const s = getService('data-security-compliance')

export default function DataSecurityCompliance() {
  return (
    <>
      <section className="bg-[radial-gradient(circle_at_50%_0%,#BFEBDD,#FFFDF8_75%)] pt-32">
        <div className="wrap"><HeroCopy s={s} center /><div className="mx-auto mt-10 max-w-md"><AccessRings /></div></div>
      </section>
      <Features s={s} variant="rows" title="Controls we work on" />
      <Process s={s} variant="zigzag" />
      <Overview s={s} shape="rounded-full" />
      <Benefits s={s} />
      <TechStrip s={s} />
      <Pricing s={s} />
      <Closing s={s} />
    </>
  )
}
