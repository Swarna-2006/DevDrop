import { useDraggable } from '@dnd-kit/core'
import { useState } from 'react'
import { 
  Square, Box, Grid as GridIcon, Columns as ColumnsIcon, Minus, MoveVertical,
  Type as TypeIcon, Pilcrow, List, Quote, 
  MousePointerClick, PlaySquare, Link,
  Image as ImageIcon, Video, Youtube, Star, Images,
  Navigation, Menu as MenuIcon, ChevronDown, AppWindow,
  TextCursorInput, FormInput, CheckSquare, CircleDot, ListTree, FileText, Send,
  LayoutTemplate, Sparkles, Info, DollarSign, MessageSquare, Mail, Target, ArrowDownToLine,
  CreditCard, Badge as BadgeIcon, User, BellRing, ListCollapse, ChevronRight
} from 'lucide-react'

const COMPONENT_TYPES = [
  { category: 'Layout', items: [
    { type: 'section', label: 'Section', icon: Square },
    { type: 'container', label: 'Container', icon: Box },
    { type: 'grid', label: 'Grid', icon: GridIcon },
    { type: 'columns', label: 'Columns', icon: ColumnsIcon },
    { type: 'spacer', label: 'Spacer', icon: MoveVertical },
    { type: 'divider', label: 'Divider', icon: Minus }
  ]},
  { category: 'Typography', items: [
    { type: 'heading', label: 'Heading', icon: TypeIcon },
    { type: 'paragraph', label: 'Paragraph', icon: Pilcrow },
    { type: 'text', label: 'Text', icon: TypeIcon },
    { type: 'list', label: 'List', icon: List },
    { type: 'quote', label: 'Quote', icon: Quote },
  ]},
  { category: 'Buttons', items: [
    { type: 'button', label: 'Button', icon: MousePointerClick },
    { type: 'icon_button', label: 'Icon Button', icon: Star },
    { type: 'cta_button', label: 'CTA Button', icon: PlaySquare },
    { type: 'link_button', label: 'Link Button', icon: Link },
  ]},
  { category: 'Media', items: [
    { type: 'image', label: 'Image', icon: ImageIcon },
    { type: 'video', label: 'Video', icon: Video },
    { type: 'youtube', label: 'YouTube', icon: Youtube },
    { type: 'icon', label: 'Icon', icon: Star },
    { type: 'gallery', label: 'Gallery', icon: Images }
  ]},
  { category: 'Navigation', items: [
    { type: 'navbar', label: 'Navbar', icon: Navigation },
    { type: 'menu', label: 'Menu', icon: MenuIcon },
    { type: 'dropdown', label: 'Dropdown', icon: ChevronDown },
    { type: 'tabs', label: 'Tabs', icon: AppWindow },
  ]},
  { category: 'Forms', items: [
    { type: 'input', label: 'Input', icon: TextCursorInput },
    { type: 'textarea', label: 'Textarea', icon: FormInput },
    { type: 'checkbox', label: 'Checkbox', icon: CheckSquare },
    { type: 'radio', label: 'Radio', icon: CircleDot },
    { type: 'select', label: 'Select', icon: ListTree },
    { type: 'form', label: 'Form', icon: FileText },
    { type: 'submit_button', label: 'Submit', icon: Send },
  ]},
  { category: 'Website Blocks', items: [
    { type: 'hero_block', label: 'Hero', icon: LayoutTemplate },
    { type: 'features_block', label: 'Features', icon: Sparkles },
    { type: 'about_block', label: 'About', icon: Info },
    { type: 'pricing_block', label: 'Pricing', icon: DollarSign },
    { type: 'testimonials_block', label: 'Testimonials', icon: MessageSquare },
    { type: 'contact_block', label: 'Contact', icon: Mail },
    { type: 'footer_block', label: 'Footer', icon: ArrowDownToLine },
    { type: 'cta_block', label: 'CTA', icon: Target },
  ]},
  { category: 'Advanced', items: [
    { type: 'card', label: 'Card', icon: CreditCard },
    { type: 'badge', label: 'Badge', icon: BadgeIcon },
    { type: 'avatar', label: 'Avatar', icon: User },
    { type: 'alert', label: 'Alert', icon: BellRing },
    { type: 'accordion', label: 'Accordion', icon: ListCollapse },
  ]}
]

export function Sidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'Layout': true,
    'Website Blocks': true,
    'Typography': true,
    'Buttons': false,
    'Media': false,
    'Navigation': false,
    'Forms': false,
    'Advanced': false,
  })

  const toggleCategory = (cat: string) => {
    setExpanded(prev => ({...prev, [cat]: !prev[cat]}))
  }

  return (
    <div className="sidebar" style={{paddingRight: 8}}>
      <h3 style={{marginBottom: 12}}>Add Elements</h3>
      {COMPONENT_TYPES.map(cat => (
        <div key={cat.category} className="sidebar-category" style={{marginBottom: 16}}>
          <div 
            onClick={() => toggleCategory(cat.category)}
            style={{display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', background: 'var(--input-bg)', padding: '6px 10px', borderRadius: 8, marginBottom: 8}}
          >
            {expanded[cat.category] ? <ChevronDown size={14} color="var(--text-secondary)"/> : <ChevronRight size={14} color="var(--text-secondary)"/>}
            <h4 style={{margin: 0, marginTop: 1}}>{cat.category}</h4>
          </div>
          {expanded[cat.category] && (
            <div className="components-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {cat.items.map(comp => (
                <DraggableSidebarItem key={comp.type} type={comp.type} label={comp.label} IconComponent={comp.icon} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function DraggableSidebarItem({ type, label, IconComponent }: { type: string, label: string, IconComponent: any }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: `sidebar-${type}`,
    data: { type, isSidebarItem: true }
  })

  return (
    <div ref={setNodeRef} {...listeners} {...attributes} className="sidebar-item" style={{height: 36, fontSize: 11}}>
      <IconComponent size={14} className="icon" style={{color: 'var(--text-secondary)'}} />
      <span style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{label}</span>
    </div>
  )
}
