
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { mainNav } from '../data/navigation'
import { services, servicePath } from '../data/services'
import Icon from './Icon'
import logo from '../data/logo.jpeg'

export function Logo() {
  return (
    <Link
      to="/"
      aria-label="NEXTECH GEN Home"
      className="flex shrink-0 items-center"
    >
      <img
        src={logo}
        alt="NEXTECH GEN Logo"
        className="h-12 w-[170px] shrink-0 object-contain sm:h-14 sm:w-[200px] lg:h-16 lg:w-[220px]"
      />
    </Link>
  )
}

const ServiceLinks = ({ onClick }) => services.map((s) => (
  <NavLink
    key={s.slug}
    to={servicePath(s.slug)}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 rounded-xl p-2.5 text-sm font-medium hover:bg-mint/40 ${
        isActive ? 'bg-mint/50' : ''
      }`
    }
  >
    <span
      className="grid size-9 shrink-0 place-items-center rounded-lg"
      style={{ background: s.accent }}
    >
      <Icon name={s.icon} size={17} />
    </span>
    {s.title}
  </NavLink>
))

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const [mobileDrop, setMobileDrop] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setDrop(false)
    setMobileDrop(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setDrop(false)
      }
    }

    window.addEventListener('keydown', onKey)

    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open || pathname !== '/'
  const active = (to) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid
          ? 'border-b border-ink/10 bg-paper/85 backdrop-blur-lg'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="wrap flex h-18 items-center justify-between gap-4"
      >
        {/* Company Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => {
            const isServices = item.to === '/services'

            return (
              <li
                key={item.to}
                className="relative"
                onMouseEnter={
                  isServices ? () => setDrop(true) : undefined
                }
                onMouseLeave={
                  isServices ? () => setDrop(false) : undefined
                }
                onBlur={
                  isServices
                    ? (e) =>
                        !e.currentTarget.contains(e.relatedTarget) &&
                        setDrop(false)
                    : undefined
                }
              >
                <div className="flex items-center">
                  <Link
                    to={item.to}
                    aria-current={
                      active(item.to) ? 'page' : undefined
                    }
                    className="relative whitespace-nowrap px-4 py-2 text-sm font-semibold"
                  >
                    {active(item.to) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-mint/70"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}

                    <span className="relative">
                      {item.label}
                    </span>
                  </Link>

                  {isServices && (
                    <button
                      type="button"
                      onClick={() => setDrop((v) => !v)}
                      aria-expanded={drop}
                      aria-label="Show all services"
                      className="-ml-1 grid size-8 place-items-center rounded-full"
                    >
                      <ChevronDown
                        size={16}
                        className={`transition ${
                          drop ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {isServices && (
                  <AnimatePresence>
                    {drop && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
                      >
                        <div className="rounded-3xl border border-ink/10 bg-paper p-3 shadow-2xl shadow-ink/10">
                          <ServiceLinks
                            onClick={() => setDrop(false)}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            )
          })}
        </ul>

        {/* Right Side Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/get-quote"
            className="btn btn-primary hidden sm:inline-flex"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-mint/60 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-paper lg:hidden"
          >
            <div className="wrap max-h-[calc(100dvh-4.5rem)] space-y-1 overflow-y-auto pb-8 pt-2">
              {mainNav.map((item) => (
                <div key={item.to}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`flex-1 rounded-2xl px-4 py-3 font-display text-xl font-bold ${
                        active(item.to) ? 'bg-mint/60' : ''
                      }`}
                    >
                      {item.label}
                    </Link>

                    {item.to === '/services' && (
                      <button
                        type="button"
                        className="grid size-12 place-items-center"
                        aria-label="Show all services"
                        aria-expanded={mobileDrop}
                        onClick={() =>
                          setMobileDrop((v) => !v)
                        }
                      >
                        <ChevronDown
                          className={`transition ${
                            mobileDrop ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.to === '/services' && mobileDrop && (
                    <div className="py-1 pl-2">
                      <ServiceLinks
                        onClick={() => setOpen(false)}
                      />
                    </div>
                  )}
                </div>
              ))}

              <Link
                to="/get-quote"
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-4 w-full"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
