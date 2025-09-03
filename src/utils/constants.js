let uidCounter = 1
export const uid = () => `el_${uidCounter++}`

export const PALETTE = [
  { type: 'heading', label: 'Heading' },
  { type: 'text', label: 'Paragraph' },
  { type: 'button', label: 'Button' },
  { type: 'image', label: 'Image' },
  { type: 'spacer', label: 'Spacer' },
  { type: 'section', label: 'Section' },
]

export const DEFAULT_PROPS = {
  heading: { text: 'Your headline', align: 'left', size: 32, color: '#0f172a' },
  text: { text: 'A short supporting paragraph goes here.', align: 'left', size: 16, color: '#334155' },
  button: { label: 'Click me', align: 'left', bg: '#111827', color: '#ffffff', width: 'auto' },
  image: { url: 'https://picsum.photos/800/400', alt: 'Image', radius: 12, align: 'center' },
  spacer: { height: 24 },
  section: { bg: '#ffffff', padding: 20, radius: 12 }
}
