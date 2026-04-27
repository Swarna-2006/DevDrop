import { NodeId, Node, PageSettings } from '../store/useEditorStore'
import { saveAs } from 'file-saver'

function camelToKebab(str: string) {
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase()
}

export function exportProject(
  nodes: Record<NodeId, Node>,
  rootNodes: NodeId[],
  pageSettings?: PageSettings
) {

  const canvasWidth = pageSettings?.canvasWidth || 1920
  const canvasHeight = pageSettings?.canvasHeight || 1080

  const generateNodeHTML = (id: NodeId): string => {
    const node = nodes[id]
    if (!node) return ''

    let style = `
position:absolute;
left:${node.x}px;
top:${node.y}px;
width:${typeof node.width === 'number' ? node.width + 'px' : node.width};
height:${typeof node.height === 'number' ? node.height + 'px' : node.height};
z-index:${node.zIndex};
`

    for (const [key, value] of Object.entries(node.styles)) {
      if (value) {
        style += `${camelToKebab(key)}:${value};`
      }
    }

    if (node.type === 'text' || node.type === 'heading') {
      const Tag = node.type === 'heading' ? 'h2' : 'p'
      return `<${Tag} style="${style}">${node.content || ''}</${Tag}>`
    }

    if (node.type === 'image') {
      return `<img src="${node.content || ''}" style="${style}" />`
    }

    if (node.type === 'video') {
      return `<video src="${node.content || ''}" controls style="${style}"></video>`
    }

    if (node.type === 'youtube') {
      return `<iframe src="${node.content || ''}" frameborder="0" allowfullscreen style="${style}"></iframe>`
    }

    if (node.type === 'button') {
      return `<button style="${style}border:none;cursor:pointer;">${node.content || 'Button'}</button>`
    }

    if (node.type === 'icon') {
      return `<div style="${style}display:flex;align-items:center;justify-content:center;">${node.content || '⭐'}</div>`
    }

    if (node.type === 'divider') {
      return `<div style="${style}"></div>`
    }

    return `<div style="${style}">${node.content || ''}</div>`
  }

  const sortedRoots = [...rootNodes].sort(
    (a, b) => (nodes[a]?.zIndex || 0) - (nodes[b]?.zIndex || 0)
  )

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DevDrop Export</title>

<style>
*{
box-sizing:border-box;
margin:0;
padding:0;
}

body{
background:${pageSettings?.backgroundColor || "#f5f5f5"};
font-family:${pageSettings?.fontFamily || "Inter"};
}

.canvas{
position:relative;
width:${canvasWidth}px;
height:${canvasHeight}px;
margin:0 auto;
background:${pageSettings?.backgroundColor || "white"};
background-image:${pageSettings?.backgroundImage ? `url(${pageSettings.backgroundImage})` : "none"};
background-size:cover;
background-position:center;
overflow:hidden;
}
</style>

</head>

<body>

<div class="canvas">
${sortedRoots.map(generateNodeHTML).join("\n")}
</div>

</body>
</html>
`

  const blob = new Blob([html], { type: "text/html" })
  saveAs(blob, "devdrop-export.html")
}