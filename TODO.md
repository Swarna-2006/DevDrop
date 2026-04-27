# Complete Drag-Drop Website Builder TODO

## Approved Plan Phases
**Status**: Phase 1 ✅ Complete | Next: Phase 2

### Phase 1: Infinite Canvas (Zoom/Pan/Grid) ✅
- [x] Integrate react-zoom-pan-pinch in Canvas/App.jsx
- [x] Add viewport state + wheel zoom/drag pan in App.jsx
- [x] Grid toggle/snap-to-grid (Toolbar + CSS)
- [x] Full keyboard: nudge/zoom/delete/multi-select (Ctrl+click)
- [x] Test: `cd frontend/devdrop && npm run dev` - verified zoom(pan works, elements scale/resize relative)

### Phase 2: Full Elements + Multi-Select ⏳
- [ ] Create ButtonElement.jsx, ImageElement.jsx, ContainerElement.jsx
- [ ] Update Canvas.jsx: render all element types (switch on el.type)
- [ ] Multi-select (Ctrl+click/shift+drag), group/ungroup
- [ ] Test drag-resize all elements

### Phase 3: Advanced Toolbar + History/Layers
- [ ] History/undo-redo stack in App.jsx
- [ ] Toolbar: duplicate/z-order/align/distribute/grid toggle
- [ ] New Layers.jsx panel (reorder/hide/lock)
- [ ] Test full toolbar ops

### Phase 4: Rich Properties + Utils
- [ ] Properties: Tabs (Style/Layout/Text/Flex), sliders/inputs live update
- [ ] Utils: Guidelines, responsive breakpoints preview
- [ ] Topbar: Save/Load JSON (localStorage), Preview mode toggle
- [ ] Test live editing + persistence

### Phase 5: Export + Production
- [ ] Export utils: HTML/CSS/JSON download (html2canvas)
- [ ] Multi-device preview (desktop/tablet/mobile)
- [ ] Templates library, final polish
- [ ] Commands: `npm i html2canvas lucide-react clsx`
- [ ] Final test + attempt_completion
