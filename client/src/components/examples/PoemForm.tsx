import { PoemForm } from '../PoemForm'
import { useState } from 'react'

export default function PoemFormExample() {
  const [creativity] = useState(45)
  const [spacing] = useState(60)
  const [alignment] = useState(30)
  
  return (
    <div className="w-full max-w-4xl">
      <PoemForm
        creativity={creativity}
        spacing={spacing}
        alignment={alignment}
        onLinesChange={(lines) => console.log('Poem lines updated:', lines)}
      />
    </div>
  )
}