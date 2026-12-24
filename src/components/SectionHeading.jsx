import Reveal from './Reveal'

export default function SectionHeading({ title, text, center = false, className = '' }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <h2>{title}</h2>
      {text && <p className={`lead mt-5 ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </Reveal>
  )
}
