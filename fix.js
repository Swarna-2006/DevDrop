const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf8');

const regex1 = /const handleDragEnd = useCallback\(\(event\) => \{[\s\S]*?\}, \[viewport\.scale, multiSelected, saveHistory\]\)/;
const replacement1 = `const handleDragEnd = useCallback((event) => {
    const { active, delta } = event
    const scale = viewport.scale

    if (typeof active.id === "string") {
      const canvasEl = document.querySelector('.canvas-inner')
      if (!canvasEl) return
      
      const canvasRect = canvasEl.getBoundingClientRect()
      const translatedRect = active.rect?.current?.translated
      
      const dropX = translatedRect 
        ? (translatedRect.left - canvasRect.left) / scale
        : 200
        
      const dropY = translatedRect
        ? (translatedRect.top - canvasRect.top) / scale
        : 200

      setElements(prev => {
        saveHistory(prev)
        const newElement = {
          id: Date.now(),
          type: active.id,
          content: active.id === 'text' ? "Double click to edit" : active.id === 'button' ? "Button" : active.id === 'image' ? "" : "",
          x: dropX,
          y: dropY,
          width: active.id === 'container' ? 300 : 200,
          height: active.id === 'container' ? 200 : 60,
          zIndex: prev.length,
          styles: {}
        }
        return [...prev, newElement]
      })
      return
    }

    const isMultiMove = multiSelected.find(el => el.id === active.id)

    setElements(prev => {
      const idsToMove = isMultiMove ? multiSelected.map(el => el.id) : [active.id]

      const newElements = prev.map(el => 
        idsToMove.includes(el.id) ? {
          ...el,
          x: el.x + delta.x / scale,
          y: el.y + delta.y / scale
        } : el
      )
      saveHistory(prev)
      return newElements
    })

    if (isMultiMove) {
      setMultiSelected(prev => prev.map(el => ({
        ...el,
        x: el.x + delta.x / scale,
        y: el.y + delta.y / scale
      })))
    } else {
      setSelected(prev => prev?.id === active.id ? {
        ...prev,
        x: prev.x + delta.x / scale,
        y: prev.y + delta.y / scale
      } : prev)
    }
  }, [viewport.scale, multiSelected, saveHistory])`;

code = code.replace(regex1, replacement1);

const regex2 = /const handleDragStart = useCallback\(\(event\) => \{[\s\S]*?\}, \[saveHistory\]\)/;
const replacement2 = `const handleDragStart = useCallback((event) => {
    // Only handled on drag end
  }, [])`;

code = code.replace(regex2, replacement2);

fs.writeFileSync('src/App.jsx', code);
