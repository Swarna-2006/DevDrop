import { useDroppable } from '@dnd-kit/core'
import { useEditorStore } from '../store/useEditorStore'
import { RenderNode } from './RenderNode'
import { useState, useRef, useEffect } from 'react'
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react'

export function Canvas() {
  const { rootNodes, selectNode, deviceMode, previewMode, snapToGrid, pageSettings, zoom, setZoom } = useEditorStore()

  const { setNodeRef } = useDroppable({ id: 'canvas-root' })
  
const defaultSizes = {
  desktop: { w: 1920, h: 1080 },
  tablet: { w: 800, h: 1280 },
  mobile: { w: 360, h: 800 }
}

const canvasWidth =
  pageSettings.canvasWidth ??
  defaultSizes[deviceMode].w

const canvasHeight =
  pageSettings.canvasHeight ??
  defaultSizes[deviceMode].h

  const [pan, setPan] = useState({ x: 0, y: 0 })
  const wrapperRef = useRef<HTMLDivElement>(null)

  const isSpaceDown = useRef(false)
  const isDragging = useRef(false)
  const lastPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Initial Fit to screen
    if (wrapperRef.current) {
      const availW = wrapperRef.current.clientWidth - 100
      const availH = wrapperRef.current.clientHeight - 100
      setZoom(Math.min(1, availW / canvasWidth, availH / canvasHeight))
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault()
        isSpaceDown.current = true
        if (wrapperRef.current) wrapperRef.current.style.cursor = 'grab'
      }
    }
    const onKeyUp = (e: KeyboardEvent) => { 
      if (e.code === 'Space') {
        isSpaceDown.current = false
        isDragging.current = false
        if (wrapperRef.current) wrapperRef.current.style.cursor = 'default'
      }
    }
    window.addEventListener('keydown', onKeyDown, { passive: false })
    window.addEventListener('keyup', onKeyUp)
    
    const wrapper = wrapperRef.current
    if (!wrapper) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (e.ctrlKey || e.metaKey) {
        // Pinch Zoom
        const currentZoom = useEditorStore.getState().zoom
        const zoomDelta = Math.exp(-e.deltaY / 200)
        useEditorStore.getState().setZoom(Math.min(Math.max(0.1, currentZoom * zoomDelta), 5))
      } else {
        // Trackpad Pan
        setPan(p => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }))
      }
    }
    wrapper.addEventListener('wheel', onWheel, { passive: false })
    
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      wrapper.removeEventListener('wheel', onWheel)
    }
  }, [canvasWidth])

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button === 1 || isSpaceDown.current) {
      isDragging.current = true
      lastPos.current = { x: e.clientX, y: e.clientY }
      e.currentTarget.setPointerCapture(e.pointerId)
      if (wrapperRef.current) wrapperRef.current.style.cursor = 'grabbing'
    } else {
      // VERY IMPORTANT: Only deselect if exactly clicking the Canvas wrapper directly!
      const target = e.target as HTMLElement
      if (target.classList.contains('editor-wrapper') || target.classList.contains('canvas')) {
        selectNode(null)
      }
    }
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging.current) {
      const dx = e.clientX - lastPos.current.x
      const dy = e.clientY - lastPos.current.y
      setPan(p => ({ x: p.x + dx, y: p.y + dy }))
      lastPos.current = { x: e.clientX, y: e.clientY }
    }
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging.current) {
      isDragging.current = false
      e.currentTarget.releasePointerCapture(e.pointerId)
      if (wrapperRef.current) wrapperRef.current.style.cursor = isSpaceDown.current ? 'grab' : 'default'
    }
  }

  const gridStyle = snapToGrid ? {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)`,
    backgroundSize: '20px 20px'
  } : {}

  return (
    <div 
      className={`editor-wrapper ${previewMode ? 'preview-mode' : ''}`} 
      style={{ width: '100%', height: '100%', overflow: 'hidden', background: previewMode ? '#ffffff' : 'transparent', flex: 1, position: 'relative', touchAction: 'none' }} 
      ref={wrapperRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div style={{ 
        position: 'absolute',
        top: '50%', left: '50%',
        transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) scale(${zoom})`, 
        transformOrigin: 'center center',
        width: canvasWidth,
        willChange: 'transform'
      }}>
        <div 
          ref={setNodeRef}
          className="canvas" 
          style={{ 
            ...gridStyle,
            backgroundColor: pageSettings.backgroundColor,
            backgroundImage: pageSettings.backgroundImage ? (pageSettings.backgroundImage.startsWith('url') ? pageSettings.backgroundImage : `url(${pageSettings.backgroundImage})`) : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            fontFamily: pageSettings.fontFamily,
            width: canvasWidth + 'px',
            height: canvasHeight + 'px',
            boxShadow: previewMode ? 'none' : '0 20px 60px rgba(0,0,0,0.1)',
            borderRadius: previewMode ? '0px' : '8px',
            position: 'relative', 
            overflow: 'hidden'
          }}
        >
          {rootNodes.map(id => <RenderNode key={id} id={id} />)}
        </div>
      </div>

      {!previewMode && (
        <div style={{position: 'absolute', bottom: 20, right: 20, display: 'flex', gap: 4, background: 'var(--panel-bg)', padding: '6px', borderRadius: 8, backdropFilter: 'blur(10px)', border: '1px solid var(--panel-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 50}}>
          <button className="outline" onClick={(e) => { e.stopPropagation(); setZoom(Math.max(0.1, zoom - 0.1)); }} title="Zoom Out"><ZoomOut size={14}/></button>
          <span style={{color: 'var(--text-primary)', display: 'flex', alignItems: 'center', fontSize: 11, width: 44, justifyContent: 'center', fontWeight: 600}}>{Math.round(zoom * 100)}%</span>
          <button className="outline" onClick={(e) => { e.stopPropagation(); setZoom(Math.min(5, zoom + 0.1)); }} title="Zoom In"><ZoomIn size={14}/></button>
          <div style={{width: 1, background: 'var(--panel-border)', margin: '0 4px'}} />
          <button className="outline" onClick={(e) => { e.stopPropagation(); setZoom(1); setPan({x:0, y:0}); }} title="Fit Screen"><Maximize size={14}/></button>
        </div>
      )}
    </div>
  )
}

export function getDefaultStyles(type: string) {
  if (type === 'section') return { backgroundColor: '#0F172A' }
  if (type === 'container' || type === 'card') return { backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }
  if (type === 'button' || type === 'cta_button' || type === 'submit_button') return { backgroundColor: '#2563EB', color: 'white', borderRadius: '6px' }
  if (type === 'link_button') return { color: '#2563EB', backgroundColor: 'transparent', textDecoration: 'underline' }
  if (type === 'icon_button') return { backgroundColor: '#1E293B', color: 'white', borderRadius: '50%' }
  if (type === 'heading') return { fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }
  if (type === 'text' || type === 'paragraph') return { fontSize: '15px', color: '#475569' }
  if (type === 'quote') return { fontSize: '18px', fontStyle: 'italic', color: '#475569', borderLeft: '4px solid #2563EB', paddingLeft: '16px' }
  if (type === 'list') return { fontSize: '15px', color: '#475569' }
  if (type === 'image' || type === 'video' || type === 'youtube' || type === 'gallery') return { borderRadius: '8px', objectFit: 'cover' }
  if (type === 'divider') return { backgroundColor: '#e2e8f0' }
  if (type === 'spacer') return { backgroundColor: 'transparent' }
  if (type === 'icon') return { color: '#0f172a', fontSize: '32px' }
  if (type === 'form') return { backgroundColor: 'transparent', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '24px' }
  if (type === 'input' || type === 'textarea' || type === 'select') return { backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#0f172a', padding: '0 12px' }
  if (type === 'badge') return { backgroundColor: '#2563EB', color: 'white', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }
  if (type === 'avatar') return { borderRadius: '50%', objectFit: 'cover' }
  if (type === 'alert') return { backgroundColor: '#fee2e2', color: '#ef4444', border: '1px solid #fca5a5', borderRadius: '6px', padding: '16px' }
  if (type === 'accordion') return { backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '16px' }
  if (type === 'navbar' || type === 'menu' || type === 'tabs') return { backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }
  return {}
}

export function getDefaultWidth(type: string) {
  if (type === 'section' || type === 'divider' || type === 'navbar' || type === 'hero_block' || type === 'footer_block' || type === 'contact_block' || type === 'features_block') return 1100
  if (type === 'container' || type === 'form' || type === 'gallery' || type === 'accordion' || type === 'tabs') return 800
  if (type === 'image' || type === 'video' || type === 'youtube' || type === 'card' || type === 'alert') return 350
  if (type === 'button' || type === 'cta_button' || type === 'submit_button' || type === 'dropdown') return 140
  if (type === 'input' || type === 'select') return 280
  if (type === 'textarea') return 280
  if (type === 'icon' || type === 'avatar') return 48
  if (type === 'icon_button') return 48
  if (type === 'heading' || type === 'quote') return 'auto'
  if (type === 'text' || type === 'paragraph' || type === 'list') return 400
  if (type === 'checkbox' || type === 'radio') return 24
  if (type === 'badge') return 'auto'
  if (type === 'spacer') return 1100
  return 200
}

export function getDefaultHeight(type: string) {
  if (['heading', 'text', 'paragraph', 'quote', 'list', 'badge'].includes(type)) return 'auto'
  if (type === 'section' || type === 'hero_block') return 400
  if (type === 'container' || type === 'form') return 200
  if (type === 'image' || type === 'video' || type === 'youtube' || type === 'card') return 250
  if (type === 'button' || type === 'cta_button' || type === 'submit_button' || type === 'dropdown') return 44
  if (type === 'input' || type === 'select') return 40
  if (type === 'textarea') return 100
  if (type === 'icon' || type === 'avatar' || type === 'icon_button') return 48
  if (type === 'divider') return 1
  if (type === 'spacer') return 50
  if (type === 'checkbox' || type === 'radio') return 24
  if (type === 'badge') return 24
  if (type === 'alert' || type === 'accordion' || type === 'tabs') return 60
  if (type === 'navbar') return 80
  if (type === 'footer_block') return 150
  return 100
}

export function canAcceptChildren(type?: string) {
  return ['section', 'container', 'grid', 'columns', 'navbar', 'footer', 'card', 'hero_block', 'gallery', 'pricing_block', 'form', 'accordion', 'tabs'].includes(type || '')
}
