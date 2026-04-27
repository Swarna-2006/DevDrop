import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

export type NodeId = string

export interface NodeStyles {
  backgroundColor?: string
  color?: string
  fontFamily?: string
  fontSize?: string
  fontWeight?: string
  textAlign?: string
  borderRadius?: string
  boxShadow?: string
  opacity?: number
  objectFit?: string
  backgroundImage?: string
  backgroundSize?: string
}

export interface Node {
  id: NodeId
  type: string
  content?: string
  props?: any
  styles: NodeStyles
  x: number
  y: number
  width: number | string
  height: number | string
  zIndex: number
}

export interface PageSettings {
  backgroundColor: string
  backgroundImage: string
  fontFamily: string

  canvasWidth?: number
  canvasHeight?: number
}

export interface Page {
  id: string
  name: string
  nodes: Record<NodeId, Node>
  rootNodes: NodeId[]
  pageSettings: PageSettings
}

export interface EditorState {
  nodes: Record<NodeId, Node>
  rootNodes: NodeId[]
  selectedId: NodeId | null
  deviceMode: 'desktop' | 'tablet' | 'mobile'
  previewMode: boolean
  zoom: number
  snapToGrid: boolean
  pageSettings: PageSettings
  pages: Page[]
  activePageId: string
}

export interface EditorAction {
  addNode: (node: Node) => void
  removeNode: (id: NodeId) => void
  duplicateNode: (id: NodeId) => void
  updateNode: (id: NodeId, patch: Partial<Omit<Node, 'id'>>) => void
  updateNodeStyle: (id: NodeId, styles: Partial<NodeStyles>) => void
  selectNode: (id: NodeId | null) => void
  setDeviceMode: (mode: 'desktop' | 'tablet' | 'mobile') => void
  setPreviewMode: (preview: boolean) => void
  setZoom: (zoom: number) => void
  setSnapToGrid: (snap: boolean) => void
  setNodes: (nodes: Record<NodeId, Node>, rootNodes: NodeId[], pageSettings?: PageSettings) => void
  bringToFront: (id: NodeId) => void
  sendToBack: (id: NodeId) => void
  updatePageSettings: (patch: Partial<PageSettings>) => void
  historyUndo: () => void
  historyRedo: () => void
  addPage: (name?: string) => void
  switchPage: (id: string) => void
  renamePage: (id: string, name: string) => void
  deletePage: (id: string) => void
  duplicatePage: (id: string) => void
  applyTemplate: (template: any) => void
}

export interface StoreState extends EditorState, EditorAction {
  past: EditorState[]
  future: EditorState[]
  saveHistory: () => void
}

const defaultPageSettings: PageSettings = {
  backgroundColor: '#ffffff',
  backgroundImage: '',
  fontFamily: 'Inter',

}

const initialState: EditorState = {
  nodes: {},
  rootNodes: [],
  selectedId: null,
  deviceMode: 'desktop',
  previewMode: false,
  zoom: 1,
  snapToGrid: true,
  pageSettings: defaultPageSettings,
  pages: [{
    id: 'page-home',
    name: 'Home',
    nodes: {},
    rootNodes: [],
    pageSettings: defaultPageSettings
  }],
  activePageId: 'page-home'
}

export const useEditorStore = create<StoreState>()(
persist(
(set, get) => ({
...initialState,

past: [],
future: [],

saveHistory: () => {
set((state) => ({
past: [...state.past.slice(-20), {
...state,
past: [],
future: []
}],
future: []
}))
},

historyUndo: () => {
const { past } = get()
if (!past.length) return
const previous = past[past.length - 1]
set({
...previous,
past: past.slice(0, -1)
})
},

historyRedo: () => {},

addNode: (node) => {
set((state) => ({
nodes: { ...state.nodes, [node.id]: node },
rootNodes: [...state.rootNodes, node.id]
}))
},

removeNode: (id) => {
set((state) => {
const nodes = { ...state.nodes }
delete nodes[id]
return {
nodes,
rootNodes: state.rootNodes.filter(n => n !== id)
}
})
},

duplicateNode: (id) => {
const node = get().nodes[id]
if (!node) return

const newId = uuidv4()

set((state) => ({
nodes: {
...state.nodes,
[newId]: {
...node,
id: newId,
x: node.x + 20,
y: node.y + 20
}
},
rootNodes: [...state.rootNodes, newId]
}))
},

updateNode: (id, patch) => {
set((state) => ({
nodes: {
...state.nodes,
[id]: { ...state.nodes[id], ...patch }
}
}))
},

updateNodeStyle: (id, styles) => {
set((state) => ({
nodes: {
...state.nodes,
[id]: {
...state.nodes[id],
styles: { ...state.nodes[id].styles, ...styles }
}
}
}))
},

updatePageSettings: (patch) => {
set((state) => ({
pageSettings: {
...state.pageSettings,
...patch
}
}))
},

selectNode: (id) => set({ selectedId: id }),
setDeviceMode: (mode) => set({ deviceMode: mode }),
setPreviewMode: (preview) => set({ previewMode: preview }),
setZoom: (zoom) => set({ zoom }),
setSnapToGrid: (snap) => set({ snapToGrid: snap }),

setNodes: (nodes, rootNodes, pageSettings) =>
set({
nodes,
rootNodes,
pageSettings: pageSettings || defaultPageSettings
}),

bringToFront: (id) => {
set((state) => {
const max = Math.max(...Object.values(state.nodes).map(n => n.zIndex))
return {
nodes: {
...state.nodes,
[id]: { ...state.nodes[id], zIndex: max + 1 }
}
}
})
},

sendToBack: (id) => {
set((state) => {
const min = Math.min(...Object.values(state.nodes).map(n => n.zIndex))
return {
nodes: {
...state.nodes,
[id]: { ...state.nodes[id], zIndex: min - 1 }
}
}
})
},

addPage: (name = "New Page") => {
const newPage: Page = {
id: uuidv4(),
name,
nodes: {},
rootNodes: [],
pageSettings: defaultPageSettings
}

set((state) => ({
pages: [...state.pages, newPage],
activePageId: newPage.id,
nodes: {},
rootNodes: [],
pageSettings: defaultPageSettings
}))
},

switchPage: (id) => {
const page = get().pages.find(p => p.id === id)
if (!page) return

set({
activePageId: id,
nodes: page.nodes,
rootNodes: page.rootNodes,
pageSettings: page.pageSettings
})
},

renamePage: (id, name) => {
set(state => ({
pages: state.pages.map(p =>
p.id === id ? { ...p, name } : p
)
}))
},

deletePage: (id) => {
set(state => ({
pages: state.pages.filter(p => p.id !== id)
}))
},

duplicatePage: (id) => {
const page = get().pages.find(p => p.id === id)
if (!page) return

const copy = {
...page,
id: uuidv4(),
name: page.name + " Copy"
}

set(state => ({
pages: [...state.pages, copy]
}))
},

applyTemplate: (template) => {
  const { setNodes } = get()

  setNodes(
    template.nodes,
    template.rootNodes,
    template.pageSettings
  )
},
}),

{
name: "CODEFREE-FORGE-editor-storage"
}
))