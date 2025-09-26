import { PrintView } from '../PrintView'

export default function PrintViewExample() {
  const exampleLines = [
    {
      id: 'line-1',
      text: 'The morning dew glistens',
      style: { left: '10%', top: '20%', fontFamily: 'Georgia, serif' }
    },
    {
      id: 'line-2', 
      text: 'Upon the garden leaves',
      style: { left: '15%', top: '30%', fontFamily: 'Georgia, serif' }
    },
    {
      id: 'line-3',
      text: 'A symphony of light',
      style: { left: '20%', top: '40%', fontFamily: 'Georgia, serif' }
    }
  ]
  
  return (
    <PrintView lines={exampleLines} title="Morning Reflections" />
  )
}