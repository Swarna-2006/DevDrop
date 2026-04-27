import './styles/layout.css'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { Canvas, getDefaultStyles, getDefaultWidth, getDefaultHeight, canAcceptChildren } from './components/Canvas'
import { Properties } from './components/Properties'
import { useEditorStore, Node } from './store/useEditorStore'
import { useEffect, useState } from 'react'
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor, closestCenter } from '@dnd-kit/core'
import { v4 as uuidv4 } from 'uuid'
import { RenderNode } from './components/RenderNode'

function App() {
  const { rootNodes, nodes, addNode, updateNode, historyUndo, historyRedo, removeNode, duplicateNode, selectedId, previewMode, zoom, snapToGrid } = useEditorStore()
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  useEffect(() => {


  const handleDragEnd = (e: any) => {
    setActiveId(null)
    const { active, delta, over } = e
    if (!over) return

    if (active.data.current?.isSidebarItem) {
      const type = active.data.current.type
      const canvasEl = document.querySelector('.canvas')
      let dropX = 100
      let dropY = 100

      if (canvasEl && active.rect.current.translated) {
        const currentDevice = useEditorStore.getState().deviceMode
        const targetCanvasWidth = currentDevice === 'desktop' ? 1100 : currentDevice === 'tablet' ? 768 : 375
        const rect = canvasEl.getBoundingClientRect()
        const scale = rect.width / targetCanvasWidth

        dropX = (active.rect.current.translated.left - rect.left) / scale
        dropY = (active.rect.current.translated.top - rect.top) / scale
      }

      // Vertical Stacking Architecture: If dropping a structural section/block, dynamically auto-align perfectly sequentially downwards!
      const isStructuralSection = ['section', 'navbar', 'hero_block', 'features_block', 'about_block', 'contact_block', 'pricing_block', 'testimonials_block', 'cta_block', 'footer_block'].includes(type)

      if (isStructuralSection) {
        let maxSectionY = 0
        const activeNodes = useEditorStore.getState().nodes
        Object.values(activeNodes).forEach(n => {
          if (['section', 'navbar', 'hero_block', 'features_block', 'about_block', 'contact_block', 'pricing_block', 'testimonials_block', 'cta_block', 'footer_block'].includes(n.type)) {
            const h = typeof n.height === 'number' ? n.height : parseInt(String(n.height), 10) || 0
            if (n.y + h > maxSectionY) {
              maxSectionY = n.y + h
            }
          }
        })
        dropY = maxSectionY
        dropX = 0 // Perfectly left-align structural blocks spanning 100% canvas bounds natively
      }

      const buildNode = (t: string, xOff = 0, yOff = 0): Node => {
        return {
          id: uuidv4(),
          type: t,
          x: snap(dropX + xOff),
          y: snap(dropY + yOff),
          width: getDefaultWidth(t),
          height: getDefaultHeight(t),
          zIndex: rootNodes.length,
          styles: getDefaultStyles(t),
        }
      }

      if (type === 'navbar') {
        const bg = buildNode('section')
        bg.styles.backgroundColor = '#ffffff'
        bg.styles.boxShadow = '0 4px 6px rgba(0,0,0,0.05)'
        bg.height = 80
        const logo = buildNode('heading', 40, 20)
        logo.content = 'MyLogo'
        logo.styles.fontSize = '24px'
        logo.height = 40
        const link = buildNode('text', 400, 30)
        link.content = 'Home   About   Features   Contact'
        link.styles.fontWeight = '500'
        addNode(bg); addNode(logo); addNode(link)
      } else if (type === 'hero_block') {
        const bg = buildNode('section')
        bg.styles.backgroundColor = '#1e293b'
        const head = buildNode('heading', 40, 40)
        head.content = 'Welcome to Hero'
        head.styles.color = '#ffffff'
        const desc = buildNode('text', 40, 120)
        desc.content = 'A stunning hero layout'
        desc.styles.color = '#cbd5e1'
        const btn = buildNode('cta_button', 40, 220)
        btn.content = 'Get Started'
        addNode(bg); addNode(head); addNode(desc); addNode(btn)
      } else if (type === 'features_block') {
        const bg = buildNode('section')
        const h = buildNode('heading', 40, 40)
        h.content = 'Our Features'
        const c1 = buildNode('container', 40, 120)
        c1.width = 300
        const c2 = buildNode('container', 360, 120)
        c2.width = 300
        addNode(bg); addNode(h); addNode(c1); addNode(c2)
      } else if (type === 'about_block') {
        const bg = buildNode('section')
        const h = buildNode('heading', 40, 40)
        h.content = 'About Us'
        const t = buildNode('paragraph', 40, 100)
        t.content = 'We are a dedicated team...'
        addNode(bg); addNode(h); addNode(t)
      } else if (type === 'contact_block') {
        const bg = buildNode('section')
        bg.styles.backgroundColor = '#f8fafc'
        const h = buildNode('heading', 40, 40)
        h.content = 'Contact Us'
        const form = buildNode('form', 40, 100)
        const name = buildNode('input', 60, 120)
        name.content = 'Name'
        const email = buildNode('input', 60, 170)
        email.content = 'Email'
        const msg = buildNode('textarea', 60, 220)
        msg.content = 'Message'
        const sub = buildNode('submit_button', 60, 340)
        sub.content = 'Send'
        addNode(bg); addNode(h); addNode(form); addNode(name); addNode(email); addNode(msg); addNode(sub)
      } else if (type === 'pricing_block') {
        const bg = buildNode('section')
        const h = buildNode('heading', 40, 40)
        h.content = 'Pricing Plans'
        const c1 = buildNode('card', 40, 120)
        const c2 = buildNode('card', 460, 120)
        addNode(bg); addNode(h); addNode(c1); addNode(c2)
      } else if (type === 'testimonials_block') {
        const bg = buildNode('section')
        const h = buildNode('heading', 40, 40)
        h.content = 'What our customers say'
        const c1 = buildNode('card', 40, 120)
        const av1 = buildNode('avatar', 60, 140)
        const q1 = buildNode('quote', 120, 140)
        q1.content = 'Amazing builder!'
        addNode(bg); addNode(h); addNode(c1); addNode(av1); addNode(q1)
      } else if (type === 'cta_block') {
        const bg = buildNode('section')
        bg.styles.backgroundColor = '#2563EB'
        const h = buildNode('heading', 40, 60)
        h.content = 'Start Building Today'
        h.styles.color = 'white'
        const btn = buildNode('button', 40, 160)
        btn.content = 'Join Now'
        btn.styles.backgroundColor = 'white'
        btn.styles.color = '#2563EB'
        addNode(bg); addNode(h); addNode(btn)
      } else if (type === 'footer_block') {
        const bg = buildNode('section')
        bg.styles.backgroundColor = '#0f172a'
        bg.height = 200
        const t = buildNode('text', 40, 80)
        t.content = '© 2026 CODEFREE FORGE. All rights reserved.'
        t.styles.color = '#cbd5e1'
        addNode(bg); addNode(t)
      } else if (type === 'form') {
        const formBG = buildNode('form')
        const t1 = buildNode('input', 20, 20)
        const t2 = buildNode('textarea', 20, 70)
        const b = buildNode('submit_button', 20, 180)
        addNode(formBG); addNode(t1); addNode(t2); addNode(b)
      } else {
        addNode(buildNode(type))
      }
    } else {
      const node = nodes[active.id]
      if (node) {
        const canvasEl = document.querySelector('.canvas')
        const currentDevice = useEditorStore.getState().deviceMode
        const targetCanvasWidth = currentDevice === 'desktop' ? 1100 : currentDevice === 'tablet' ? 768 : 375
        const rect = canvasEl?.getBoundingClientRect()
        const scale = rect ? (rect.width / targetCanvasWidth) : 1

        const dx = delta.x / scale
        const dy = delta.y / scale
        updateNode(node.id, {
          x: snap(node.x + dx),
          y: snap(node.y + dy)
        })
      }
    }
  }

  const activeNode = activeId && !activeId.toString().startsWith('sidebar-') ? nodes[activeId] : null

  return (
    <div className="app">
      <Topbar />
      {!previewMode && <Properties />}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="builder">
          {!previewMode && <Sidebar />}
          <Canvas />
        </div>
        <DragOverlay dropAnimation={null}>
          {activeNode ? <div style={{ opacity: 0.8 }}><RenderNode id={activeNode.id} overlay /></div> : null}
          {activeId?.toString().startsWith('sidebar-') ? <div style={{ padding: 10, background: '#6366f1', color: 'white', borderRadius: 6, opacity: 0.8 }}>{activeId.replace('sidebar-', '')}</div> : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
export default App
