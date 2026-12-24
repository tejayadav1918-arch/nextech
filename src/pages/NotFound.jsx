import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-content-center justify-items-center px-5 pt-20 text-center">
      <p aria-hidden="true" className="flex items-center gap-3 font-display text-[8rem] font-extrabold leading-none sm:text-[13rem]">
        4<span className="drift inline-block size-24 rounded-full border-[24px] border-mint sm:size-40 sm:border-[38px]" />4
      </p>
      <h1 className="mt-6 !text-4xl">This page does not exist.</h1>
      <p className="lead mt-4">The link may be old or the address mistyped.</p>
      <Link to="/" className="btn btn-primary mt-8">Back to homepage</Link>
    </div>
  )
}
