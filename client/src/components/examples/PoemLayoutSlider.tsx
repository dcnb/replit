import { PoemLayoutSlider } from '../PoemLayoutSlider'
import { useState } from 'react'

export default function PoemLayoutSliderExample() {
  const [value, setValue] = useState(50)
  
  return (
    <div className="w-64 p-4">
      <PoemLayoutSlider
        value={value}
        onValueChange={setValue}
        label="Visual Creativity"
        description="From traditional left-aligned to experimental layouts"
      />
    </div>
  )
}