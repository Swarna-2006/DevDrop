import { useDraggable } from '@dnd-kit/core'
import { useEditorStore } from '../store/useEditorStore'
import { Resizable } from 're-resizable'
import React, { useState } from 'react'

export function RenderNode({ id, overlay = false }: { id: string, overlay?: boolean }) {
  const { nodes, selectedId, selectNode, previewMode, updateNode, updateNodeStyle, snapToGrid, zoom } = useEditorStore()
  const node = nodes[id]
  const [editing, setEditing] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [cornerDir, setCornerDir] = useState(false)
  if (!node) return null

  const isSelected = selectedId === id
  
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ 
    id,
    disabled: editing || previewMode
  })

  const handleClick = (e: React.MouseEvent) => {
    if (previewMode) return
    e.stopPropagation()
    selectNode(id)
  }

  const baseStyle: any = {
    ...node.styles,
    width: '100%',
    height: '100%',
    cursor: editing ? 'text' : (previewMode ? 'default' : 'move'),
    transition: transform ? 'none' : 'all 0.2s ease',
  }

  let outlineStyle = 'none'
  if (!previewMode) {
    if (isSelected) outlineStyle = '2px solid #3B82F6'
    else if (hovered) outlineStyle = '1px dashed #3B82F6'
    else outlineStyle = '1px dashed transparent'
  }

  let content = null
  const semanticTags = ['section', 'form', 'nav', 'header', 'footer']
  const Tag: any = semanticTags.includes(node.type) ? node.type : 'div'

  const isHeading = node.type === 'heading'
  const isTextLike = node.type === 'text' || node.type === 'paragraph' || node.type === 'quote' || node.type === 'list'
  
  if (isHeading || isTextLike) {
    const T: any = isHeading ? 'h2' : node.type === 'quote' ? 'blockquote' : node.type === 'list' ? 'ul' : 'p'
    const inner = node.type === 'list' ? (
      <>
        <li>List Item 1</li>
        <li>List Item 2</li>
        <li>List Item 3</li>
      </>
    ) : (node.content || (isHeading ? 'Heading' : 'Text Block'))

    content = <T 
      style={{margin: 0, padding: 0, width: '100%', height: '100%', ...(node.type === 'list' ? {paddingLeft: 20} : {})}} 
      contentEditable={editing} 
      suppressContentEditableWarning 
      onBlur={(e: any) => { setEditing(false); updateNode(id, { content: e.currentTarget.innerText }) }}
      onDoubleClick={(e: any) => { if(!previewMode){ e.stopPropagation(); setEditing(true); } }}
    >{inner}</T>
  } else if (node.type === 'image' || node.type === 'avatar') {
    content = <img src={node.content || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'} style={{ width: '100%', height: '100%', objectFit: (node.styles?.objectFit as any) || 'cover', display: 'block', borderRadius: node.type === 'avatar' ? '50%' : 'inherit' }} draggable={false} />
  } else if (node.type === 'video') {
    content = <video src={node.content} controls style={{ width: '100%', display: 'block', height: '100%', objectFit: 'cover' }} />
  } else if (node.type === 'youtube') {
    content = <iframe width="100%" height="100%" src={node.content || "https://www.youtube.com/embed/dQw4w9WgXcQ"} title="YouTube video player" frameBorder="0" allow="accelerometer" allowFullScreen></iframe>
  } else if (node.type === 'button' || node.type === 'cta_button' || node.type === 'submit_button' || node.type === 'icon_button' || node.type === 'link_button') {
    content = <button style={{ width: '100%', height: '100%', background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'inherit', padding: 0 }}>{node.content || (node.type === 'icon_button' ? '⭐' : 'Button')}</button>
  } else if (node.type === 'icon') {
    content = <div style={{ fontSize: node.styles?.fontSize || '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>{node.content || '⭐'}</div>
  } else if (node.type === 'divider') {
    content = <div style={{ width: '100%', height: '100%', backgroundColor: node.styles?.backgroundColor || '#cbd5e1' }} />
  } else if (node.type === 'spacer') {
    content = <div style={{ width: '100%', height: '100%' }} />
  } else if (node.type === 'input') {
    content = <input type="text" placeholder="Type here..." readOnly={!previewMode} style={{width: '100%', height: '100%', background: 'transparent', border: 'none', color: 'inherit', outline: 'none'}} />
  } else if (node.type === 'textarea') {
    content = <textarea placeholder="Type here..." readOnly={!previewMode} style={{width: '100%', height: '100%', background: 'transparent', border: 'none', color: 'inherit', outline: 'none', resize: 'none'}} />
  } else if (node.type === 'checkbox') {
    content = <input type="checkbox" readOnly={!previewMode} style={{width: '100%', height: '100%', cursor: previewMode ? 'pointer' : 'default'}} />
  } else if (node.type === 'radio') {
    content = <input type="radio" readOnly={!previewMode} style={{width: '100%', height: '100%', cursor: previewMode ? 'pointer' : 'default'}} />
  } else if (node.type === 'select') {
    content = <select disabled={!previewMode} style={{width: '100%', height: '100%', background: 'transparent', border: 'none', color: 'inherit', outline: 'none'}}><option>Option 1</option><option>Option 2</option></select>
  } else if (node.type === 'badge') {
    content = <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%'}}>{node.content || 'New'}</div>
  } else if (node.type === 'alert') {
    content = <div style={{display: 'flex', alignItems: 'center', height: '100%'}}><span style={{marginRight: 8}}>⚠️</span> {node.content || 'Attention required.'}</div>
  } else if (node.type === 'accordion') {
    content = <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', height: '100%'}}><span>{node.content || 'Accordion Item'}</span><span>▼</span></div>
  } else {
    content = <div style={{width: '100%', height: '100%'}}></div>
  }

  // Pure Visual Rendering
  const elNode = (
    <Tag 
      style={{...baseStyle, outline: outlineStyle, outlineOffset: '0px'}} 
      onClick={handleClick} 
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {content}
    </Tag>
  )

  if (overlay) return elNode;

  if (previewMode || !isSelected) {
    return (
       <div 
         ref={setNodeRef}
         style={{ 
           position: 'absolute', 
           left: node.x, top: node.y, 
           width: node.width, height: node.height, 
           zIndex: node.zIndex, 
           opacity: isDragging ? 0.3 : 1,
           transform: transform ? `translate3d(${transform.x / zoom}px, ${transform.y / zoom}px, 0)` : 'none',
           transition: transform ? 'none' : 'left 0.2s ease, top 0.2s ease, opacity 0.2s'
         }}
         {...(!previewMode && !editing ? listeners : {})} 
         {...(!previewMode && !editing ? attributes : {})}
       >
         {elNode}
       </div>
    )
  }
  const handleStyles = {
    top: { marginTop: -4, marginLeft: -4, top: 0, left: '50%', width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    right: { marginTop: -4, marginRight: -4, top: '50%', right: 0, width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    bottom: { marginTop: -4, marginLeft: -4, bottom: 0, left: '50%', width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    left: { marginTop: -4, marginLeft: -4, top: '50%', left: 0, width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    topRight: { marginTop: -4, marginRight: -4, top: 0, right: 0, width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    bottomRight: { marginTop: -4, marginRight: -4, bottom: 0, right: 0, width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    bottomLeft: { marginTop: -4, marginLeft: -4, bottom: 0, left: 0, width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' },
    topLeft: { marginTop: -4, marginLeft: -4, top: 0, left: 0, width: 8, height: 8, background: '#fff', border: '1.5px solid #3B82F6', borderRadius: '50%' }
  }

  const isTypographyNode = ['heading', 'text', 'paragraph', 'quote', 'list', 'badge'].includes(node.type)

  return (
    <Resizable
      scale={zoom}
      lockAspectRatio={isTypographyNode && cornerDir}
      onResizeStart={(e, dir) => setCornerDir(['topRight', 'bottomRight', 'bottomLeft', 'topLeft'].includes(dir))}
      size={{ width: node.width, height: node.height }}
      onResizeStop={(e, direction, ref, delta) => {
        let newX = node.x
        let newY = node.y
        if (direction.includes('left') || direction.includes('Left')) {
          newX -= delta.width
        }
        if (direction.includes('top') || direction.includes('Top')) {
          newY -= delta.height
        }

        const newW = parseInt(ref.style.width, 10)
        const newH = parseInt(ref.style.height, 10)

        // Find children geometrically
        const oldW = typeof node.width === 'number' ? node.width : (newW - delta.width)
        const oldH = typeof node.height === 'number' ? node.height : (newH - delta.height)
        
        const scaleX = oldW === 0 ? 1 : newW / oldW
        const scaleY = oldH === 0 ? 1 : newH / oldH

        updateNode(id, { 
          width: newW, 
          height: isTypographyNode ? 'auto' : newH,
          x: snapToGrid ? Math.round(newX / 20) * 20 : newX,
          y: snapToGrid ? Math.round(newY / 20) * 20 : newY
        })

        const isCorner = ['topRight', 'bottomRight', 'bottomLeft', 'topLeft'].includes(direction)
        
        // Dynamically shift local Text scaling for direct typographic mutations
        if (isTypographyNode && isCorner && scaleX !== 1) {
          const currentFs = parseInt(String(node.styles?.fontSize || (node.type === 'heading' ? '36' : '16')), 10)
          updateNodeStyle(id, { fontSize: `${Math.max(8, Math.round(currentFs * scaleX))}px` })
        }

        // Also update all nodes that are visually completely inside this node!
        const storeNodes = useEditorStore.getState().nodes
        Object.values(storeNodes).forEach(child => {
          if (child.id === id) return
          
          let cW = typeof child.width === 'number' ? child.width : parseInt(String(child.width), 10)
          let cH = typeof child.height === 'number' ? child.height : parseInt(String(child.height), 10)
          if (isNaN(cW)) cW = 100 // fallback
          if (isNaN(cH)) cH = 20
          
          // Check if child is completely inside OLD bounds of container node
          const insideX = child.x >= node.x && (child.x + cW) <= (node.x + oldW)
          const insideY = child.y >= node.y && (child.y + cH) <= (node.y + oldH)
          
          if (insideX && insideY) {
            // Update child proportionally!
            const relX = child.x - node.x
            const relY = child.y - node.y
            
            updateNode(child.id, {
              x: newX + (relX * scaleX),
              y: newY + (relY * scaleY),
              width: cW * scaleX,
              height: ['heading', 'text', 'paragraph', 'quote', 'list', 'badge'].includes(child.type) ? 'auto' : (cH * scaleY)
            })

            const childIsText = ['heading', 'text', 'paragraph', 'quote', 'list', 'badge'].includes(child.type)
            if (childIsText && scaleX !== 1) {
              const currentChildFs = parseInt(String(child.styles?.fontSize || (child.type === 'heading' ? '36' : '16')), 10)
              updateNodeStyle(child.id, { fontSize: `${Math.max(8, Math.round(currentChildFs * scaleX))}px` })
            }
          }
        })
      }}
      grid={snapToGrid ? [20, 20] : [1, 1]}
      enable={{ top: true, right: true, bottom: true, left: true, topRight: true, bottomRight: true, bottomLeft: true, topLeft: true }}
      handleStyles={handleStyles}
      style={{ 
        position: 'absolute', 
        left: node.x,
        top: node.y,
        zIndex: node.zIndex, 
        opacity: isDragging ? 0.6 : 1,
        boxShadow: isDragging ? '0 25px 50px -12px rgba(0,0,0,0.25)' : 'none',
        transform: transform ? `translate3d(${transform.x / zoom}px, ${transform.y / zoom}px, 0)` : 'none',
        transition: transform ? 'none' : 'all 0.2s ease',
      }}
    >
      <div 
        ref={setNodeRef}
        style={{width: '100%', height: '100%'}}
        {...(!editing ? listeners: {})} 
        {...(!editing ? attributes : {})}
      >
        {elNode}
      </div>
    </Resizable>
  )
}
