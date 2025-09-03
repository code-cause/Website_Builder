// small utility to compute drop index in a container based on mouse Y
export function findDropIndex(containerRef, clientY){
  const container = containerRef?.current
  if (!container) return 0
  const rect = container.getBoundingClientRect()
  const y = clientY - rect.top
  let offset = 0
  for (let i = 0; i < container.children.length; i++){
    const child = container.children[i]
    const cRect = child.getBoundingClientRect()
    const mid = cRect.top - rect.top + cRect.height/2
    if (y < mid) return i
    offset = i+1
  }
  return offset
}
