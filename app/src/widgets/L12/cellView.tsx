// three.js viewer for cubic unit cells (L12 'unit-cell' widget).
// Display modes: lattice (small balls + sticks), space-filling (whole spheres), inside-only (each sphere cut by the cube:
// corner = 1/8, edge = 1/4, face = 1/2, body = whole), built from partial sphere geometry plus flat caps.
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { SITE_COLOR, atomsOf, type Site, type StructDef, type V3 } from './cellData'

export type CellDisplay = 'lattice' | 'fill' | 'cut'
export interface CellViewProps {
  struct: StructDef
  display: CellDisplay
  bySite?: boolean
  highlight?: Site | null
  showTouch?: boolean
  height?: number
}

const S = 2.4 // cube edge in scene units
const W = (p: V3): THREE.Vector3 => new THREE.Vector3((p[0] - 0.5) * S, (p[2] - 0.5) * S, (0.5 - p[1]) * S) // z-up crystal → y-up scene
const hex = (c: string) => new THREE.Color(c)
type Disposable = { dispose: () => void }

/** Local-frame geometry pieces (sphere axis = +Y). k = number of cube faces the centre lies on. */
function pieceGeos(r: number, k: number): THREE.BufferGeometry[] {
  const seg = 40, hs = 28
  const H = Math.PI / 2
  if (k === 0) return [new THREE.SphereGeometry(r, seg, hs)]
  if (k === 1) {
    const cap = new THREE.CircleGeometry(r, seg); cap.rotateX(H) // y = 0 plane, facing −y
    return [new THREE.SphereGeometry(r, seg, hs / 2, 0, Math.PI * 2, 0, H), cap]
  }
  if (k === 2) { // x > 0, z > 0, full y
    const c1 = new THREE.CircleGeometry(r, seg, -H, Math.PI) // z = 0 plane, x > 0
    const c2 = new THREE.CircleGeometry(r, seg, -H, Math.PI); c2.rotateY(-H) // x = 0 plane, z > 0
    return [new THREE.SphereGeometry(r, seg / 4, hs, H, H, 0, Math.PI), c1, c2]
  }
  // k = 3: x, y, z > 0
  const c1 = new THREE.CircleGeometry(r, seg / 2, 0, H)
  const c2 = new THREE.CircleGeometry(r, seg / 2, 0, H); c2.rotateY(-H)
  const c3 = new THREE.CircleGeometry(r, seg / 2, 0, H); c3.rotateX(H)
  return [new THREE.SphereGeometry(r, seg / 4, hs / 2, H, H, 0, H), c1, c2, c3]
}

/** Matrix taking the local piece frame to the cell: constrained local axes point into the cube. */
function pieceMatrix(p: V3): { k: number; m: THREE.Matrix4 } {
  const on = p.map((x) => Math.abs(x) < 1e-6 || Math.abs(x - 1) < 1e-6)
  const sgn = p.map((x) => (Math.abs(x) < 1e-6 ? 1 : -1))
  // crystal axis i → scene vector
  const ax = (i: number, s = 1) => {
    const e: V3 = [0, 0, 0]; e[i] = s
    return W(e).sub(W([0, 0, 0]))
  }
  const unit = (v: THREE.Vector3) => v.clone().normalize()
  const cons = [0, 1, 2].filter((i) => on[i]), free = [0, 1, 2].filter((i) => !on[i])
  const k = cons.length
  let X: THREE.Vector3, Y: THREE.Vector3, Z: THREE.Vector3
  if (k === 0) { X = new THREE.Vector3(1, 0, 0); Y = new THREE.Vector3(0, 1, 0); Z = new THREE.Vector3(0, 0, 1) }
  else if (k === 1) { Y = unit(ax(cons[0], sgn[cons[0]])); X = unit(ax(free[0])); Z = unit(ax(free[1])) }
  else if (k === 2) { X = unit(ax(cons[0], sgn[cons[0]])); Z = unit(ax(cons[1], sgn[cons[1]])); Y = unit(ax(free[0])) }
  else { X = unit(ax(0, sgn[0])); Y = unit(ax(1, sgn[1])); Z = unit(ax(2, sgn[2])) }
  const m = new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(W(p))
  return { k, m }
}

export default function CellView(p: CellViewProps) {
  const host = useRef<HTMLDivElement>(null)
  const api = useRef<{ rebuild: (p: CellViewProps) => void; reset: () => void } | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const latest = useRef(p); latest.current = p

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setErr('WebGL is not available in this browser.'); return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    const dom = renderer.domElement
    Object.assign(dom.style, { display: 'block', width: '100%', height: '100%', touchAction: 'none', cursor: 'grab' })
    el.appendChild(dom)

    const scene = new THREE.Scene()
    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(4, 6, 5); scene.add(key)
    const fill = new THREE.DirectionalLight(0xc8d6ff, 0.9); fill.position.set(-5, -2, -3); scene.add(fill)
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    let group = new THREE.Group(); scene.add(group)
    let owned: Disposable[] = []
    const own = <T extends Disposable>(x: T): T => { owned.push(x); return x }

    /* ----- orbit ----- */
    const HOME = { theta: 0.62, phi: 1.12, r: 7.4 }
    const view = { ...HOME }
    let spin = true, visible = true, raf = 0, dirty = true
    const placeCamera = () => {
      camera.position.set(view.r * Math.sin(view.phi) * Math.sin(view.theta), view.r * Math.cos(view.phi), view.r * Math.sin(view.phi) * Math.cos(view.theta))
      camera.lookAt(0, 0, 0); dirty = true
    }
    const pointers = new Map<number, { x: number; y: number }>()
    let pinch = 0
    const onDown = (e: PointerEvent) => {
      dom.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      dom.style.cursor = 'grabbing'; spin = false
      if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y) }
    }
    const onMove = (e: PointerEvent) => {
      const prev = pointers.get(e.pointerId)
      if (!prev) return
      if (pointers.size === 1) {
        view.theta -= (e.clientX - prev.x) * 0.01
        view.phi = Math.min(Math.PI - 0.12, Math.max(0.12, view.phi - (e.clientY - prev.y) * 0.01))
      }
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (pinch > 0) view.r = Math.min(14, Math.max(3.6, view.r * (pinch / d)))
        pinch = d
      }
      placeCamera()
    }
    const onUp = (e: PointerEvent) => { pointers.delete(e.pointerId); pinch = 0; dom.style.cursor = 'grab' }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault(); spin = false
      view.r = Math.min(14, Math.max(3.6, view.r * Math.exp(e.deltaY * 0.001))); placeCamera()
    }
    dom.addEventListener('pointerdown', onDown); dom.addEventListener('pointermove', onMove)
    dom.addEventListener('pointerup', onUp); dom.addEventListener('pointercancel', onUp)
    dom.addEventListener('wheel', onWheel, { passive: false })

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false); camera.aspect = w / h
      // keep the whole cube in view on narrow panels
      camera.fov = w / h < 0.9 ? 44 : 36
      camera.updateProjectionMatrix(); dirty = true
    }
    const ro = new ResizeObserver(resize); ro.observe(el); resize()
    const io = new IntersectionObserver((es) => { visible = es[0]?.isIntersecting ?? true }); io.observe(el)

    /* ----- content ----- */
    const mat = (color: THREE.Color, opacity = 1) => own(new THREE.MeshStandardMaterial({
      color, roughness: 0.38, metalness: 0.05, side: THREE.DoubleSide,
      transparent: opacity < 1, opacity, depthWrite: opacity >= 1,
    }))
    const cyl = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material) => {
      const d = b.clone().sub(a); const L = d.length()
      const mesh = new THREE.Mesh(own(new THREE.CylinderGeometry(r, r, L, 10)), m)
      mesh.position.copy(a.clone().add(b).multiplyScalar(0.5))
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())
      group.add(mesh); return mesh
    }

    const rebuild = (q: CellViewProps) => {
      scene.remove(group); owned.forEach((o) => o.dispose()); owned = []
      group = new THREE.Group(); scene.add(group)
      const st = q.struct
      const atoms = atomsOf(st)

      // cell edges
      const edgeMat = own(new THREE.MeshStandardMaterial({ color: 0x3a3a44, roughness: 0.6 }))
      const corners: V3[] = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]]
      corners.forEach((a) => corners.forEach((b) => {
        const diff = a.reduce((s, x, i) => s + Math.abs(x - b[i]), 0)
        if (diff === 1 && a.join() < b.join()) cyl(W(a), W(b), q.display === 'lattice' ? 0.018 : 0.012, edgeMat)
      }))

      // sticks between nearest neighbours (lattice view)
      if (q.display === 'lattice' && st.bond) {
        const stickMat = own(new THREE.MeshStandardMaterial({ color: 0xb8bcc8, roughness: 0.5 }))
        for (let i = 0; i < atoms.length; i++) for (let j = i + 1; j < atoms.length; j++) {
          const A = atoms[i], B = atoms[j]
          if (st.kind === 'ionic' && A.sp === B.sp) continue
          const d = Math.hypot(A.p[0] - B.p[0], A.p[1] - B.p[1], A.p[2] - B.p[2])
          if (Math.abs(d - st.bond) < 1e-3) cyl(W(A.p), W(B.p), 0.028, stickMat)
        }
      }

      // atoms
      const cache = new Map<string, THREE.BufferGeometry[]>()
      const geos = (r: number, k: number) => {
        const key = `${k}:${r.toFixed(4)}`
        let g = cache.get(key)
        if (!g) { g = pieceGeos(r, k).map(own); cache.set(key, g) }
        return g
      }
      const mats = new Map<string, THREE.Material>()
      const matFor = (color: string, faded: boolean) => {
        const key = color + (faded ? ':f' : '')
        let m = mats.get(key)
        if (!m) { m = mat(hex(color), faded ? 0.13 : 1); mats.set(key, m) }
        return m
      }
      atoms.forEach((a) => {
        const sp = st.species[a.sp]
        const faded = !!q.highlight && a.site !== q.highlight
        const color = q.bySite ? SITE_COLOR[a.site] : sp.color
        const m = matFor(color, faded)
        if (q.display === 'cut') {
          const { k, m: M } = pieceMatrix(a.p)
          geos(sp.r * S, k).forEach((g) => {
            const mesh = new THREE.Mesh(g, m)
            mesh.matrixAutoUpdate = false; mesh.matrix.copy(M)
            if (faded) mesh.renderOrder = 2
            group.add(mesh)
          })
        } else {
          const r = q.display === 'fill' ? sp.r * S : Math.max(0.07, sp.r * 0.42) * S
          const mesh = new THREE.Mesh(geos(r, 0)[0], m)
          mesh.position.copy(W(a.p))
          if (faded) mesh.renderOrder = 2
          group.add(mesh)
        }
      })

      // contact line (metals): drawn on top
      if (q.showTouch && st.touch) {
        const tm = own(new THREE.MeshBasicMaterial({ color: 0xff3b30, depthTest: false, transparent: true, opacity: 0.95 }))
        const l = cyl(W(st.touch[0]), W(st.touch[1]), 0.03, tm); l.renderOrder = 5
        const dotG = own(new THREE.SphereGeometry(0.06, 16, 12))
        st.touch.forEach((pt) => { const d = new THREE.Mesh(dotG, tm); d.position.copy(W(pt)); d.renderOrder = 5; group.add(d) })
      }
      dirty = true
    }

    api.current = { rebuild, reset: () => { Object.assign(view, HOME); spin = true; placeCamera() } }
    placeCamera(); rebuild(latest.current)

    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      if (spin) { view.theta += 0.003; placeCamera() }
      if (dirty) { renderer.render(scene, camera); dirty = false }
    }
    loop()

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      dom.removeEventListener('pointerdown', onDown); dom.removeEventListener('pointermove', onMove)
      dom.removeEventListener('pointerup', onUp); dom.removeEventListener('pointercancel', onUp)
      dom.removeEventListener('wheel', onWheel)
      owned.forEach((o) => o.dispose()); owned = []
      renderer.dispose(); renderer.forceContextLoss()
      if (dom.parentNode === el) el.removeChild(dom)
      api.current = null
    }
  }, [])

  useEffect(() => { api.current?.rebuild(p) }, [p.struct, p.display, p.bySite, p.highlight, p.showTouch]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { api.current?.reset() }, [p.struct.id])

  return (
    <div className="cell-3d" style={{ height: p.height ?? 300 }}>
      <div ref={host} className="cell-3d-host" />
      {err ? <div className="cell-3d-err">{err}</div> : <span className="cell-3d-hint">drag to rotate · scroll or pinch to zoom</span>}
    </div>
  )
}
