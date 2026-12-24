import { Component, lazy, Suspense } from 'react'

const HeroScene = lazy(() => import('./HeroScene'))

const hasWebGL = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

const Placeholder = ({ message }) => (
  <div className="grid h-full w-full place-content-center justify-items-center gap-4 text-center text-sm text-soft">
    <div className="h-40 w-40 rounded-full bg-gradient-to-br from-mint via-peach to-lavender" />
    {message}
  </div>
)

export default class SceneBoundary extends Component {
  state = { failed: false, supported: hasWebGL() }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed || !this.state.supported) return <Placeholder message="3D view is unavailable on this device." />
    return <Suspense fallback={<Placeholder message="Loading 3D view" />}><HeroScene /></Suspense>
  }
}
