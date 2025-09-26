import { PoemLayoutControls } from '../PoemLayoutControls'
import { useState } from 'react'

export default function PoemLayoutControlsExample() {
  const [creativity, setCreativity] = useState(30)
  const [spacing, setSpacing] = useState(50)
  const [alignment, setAlignment] = useState(20)
  
  const handleRandomize = () => {
    setCreativity(Math.floor(Math.random() * 100))
    setSpacing(Math.floor(Math.random() * 100))
    setAlignment(Math.floor(Math.random() * 100))
  }
  
  return (
    <div className="max-w-sm">
      <PoemLayoutControls
        creativity={creativity}
        onCreativityChange={setCreativity}
        spacing={spacing}
        onSpacingChange={setSpacing}
        alignment={alignment}
        onAlignmentChange={setAlignment}
        onRandomize={handleRandomize}
      />
    </div>
  )
}