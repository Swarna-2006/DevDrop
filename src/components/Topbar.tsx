import { templates } from "../templates/template.ts"
import { useEditorStore } from '../store/useEditorStore'
import { exportProject } from '../utils/exportCode'
import { useRef, useState } from 'react'
import { Laptop, Tablet, Smartphone, Undo2, Redo2, Eye, EyeOff, Download, Upload, Grid, LogOut } from 'lucide-react'

export function Topbar() {

  const {
    historyUndo,
    historyRedo,
    past,
    future,
    previewMode,
    setPreviewMode,
    deviceMode,
    setDeviceMode,
    nodes,
    rootNodes,
    snapToGrid,
    setSnapToGrid,
    setNodes,
    pageSettings,
    pages,
    activePageId,
    addPage,
    switchPage,
    renamePage,
    deletePage
  } = useEditorStore()

  const applyTemplate = useEditorStore(state => state.applyTemplate)

  const [editingPageId, setEditingPageId] = useState<string | null>(null)
  const [showTemplates, setShowTemplates] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    exportProject(nodes, rootNodes, pageSettings)
  }

  const handleImport = (e: any) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string)
        if (data.nodes && data.rootNodes) {
          setNodes(data.nodes, data.rootNodes, data.pageSettings)
        }
      } catch {
        alert("Invalid project file")
      }
    }
    reader.readAsText(file)
  }

  const handleLogout = () => {
    localStorage.removeItem("auth")
    window.location.href = "/"
  }

  return (
    <>
      <div className="topbar">

        {/* LOGO */}
        <h2 style={{
          fontSize: 16,
          fontWeight: 700,
          margin: 0,
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0
        }}>
          CODEFREE FORGE
        </h2>

        {/* PAGES */}
        <div style={{
          display: 'flex',
          marginLeft: 32,
          gap: 6,
          flex: 1,
          overflowX: 'auto',
          alignItems: 'center',
          padding: '0 4px'
        }} className="hide-scrollbar">

          {pages.map(page => (
            <div
              key={page.id}
              onClick={() => switchPage(page.id)}
              onDoubleClick={() => setEditingPageId(page.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                backgroundColor: activePageId === page.id
                  ? 'var(--accent-primary)'
                  : 'transparent',
                color: activePageId === page.id
                  ? '#ffffff'
                  : 'var(--text-secondary)',
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                whiteSpace: 'nowrap'
              }}
            >
              {editingPageId === page.id ? (
                <input
                  autoFocus
                  defaultValue={page.name}
                  onBlur={(e) => {
                    renamePage(page.id, e.target.value || 'Untitled')
                    setEditingPageId(null)
                  }}
                />
              ) : (
                <span>{page.name}</span>
              )}

              {pages.length > 1 && (
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    deletePage(page.id)
                  }}
                >
                  ✕
                </div>
              )}
            </div>
          ))}

          <button onClick={() => addPage()}>+</button>
        </div>

        {/* DEVICE SWITCH */}
        <div style={{ display: 'flex', gap: '4px' }}>
          <button onClick={() => setDeviceMode('desktop')}>
            <Laptop size={16} />
          </button>

          <button onClick={() => setDeviceMode('tablet')}>
            <Tablet size={16} />
          </button>

          <button onClick={() => setDeviceMode('mobile')}>
            <Smartphone size={16} />
          </button>
        </div>

        {/* ACTION BUTTONS */}
        <div className="topbar-buttons" style={{ display: 'flex', gap: '8px' }}>

          <button onClick={() => setSnapToGrid(!snapToGrid)}>
            <Grid size={16} />
          </button>

          <button onClick={historyUndo} disabled={!past.length}>
            <Undo2 size={16} />
          </button>

          <button onClick={historyRedo} disabled={!future.length}>
            <Redo2 size={16} />
          </button>

          <button onClick={() => setPreviewMode(!previewMode)}>
            {previewMode ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>

          <button onClick={handleExport}>
            <Download size={16} />
          </button>

          {/* Templates */}
          <button onClick={() => setShowTemplates(true)}>
            Templates
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            style={{
              background: "#449aef",
              color: "white",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer"
            }}
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>
      </div>

      {/* TEMPLATE MODAL */}
      {showTemplates && (
        <div style={overlayStyle}>
          <div style={modalStyle}>

            <h3 style={{ marginBottom: 16 }}>
              Select Template
            </h3>

            <div style={gridStyle}>
              {templates.map((t, i) => (
                <div
                  key={i}
                  onClick={() => {
                    applyTemplate(t.data)
                    setShowTemplates(false)
                  }}
                  style={cardStyle}
                >
                  <h4 style={{ margin: 0, color: "#111827" }}>
                    🚀 {t.name}
                  </h4>

                  <p style={{
                    fontSize: 12,
                    color: "#6b7280",
                    marginTop: 6
                  }}>
                    Click to apply
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowTemplates(false)}
              style={{
                marginTop: 20,
                padding: "8px 14px",
                borderRadius: "6px",
                border: "none",
                background: "#111827",
                color: "#fff",
                cursor: "pointer"
              }}
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  )
}

/* STYLES */

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999
}

const modalStyle: React.CSSProperties = {
  background: "#ffffff",
  padding: "24px",
  borderRadius: "14px",
  width: "70%",
  maxHeight: "80%",
  overflow: "auto",
  color: "#111827"
}

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
  gap: "16px"
}

const cardStyle: React.CSSProperties = {
  border: "1px solid #e5e7eb",
  padding: "16px",
  borderRadius: "12px",
  cursor: "pointer",
  textAlign: "center",
  background: "#ffffff",
  color: "#111827",
  fontWeight: 600,
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "all 0.2s ease"
}