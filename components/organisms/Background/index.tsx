'use client'

import './style.css'
import Cubes from '@/components/organisms/Cubes'

const Background = () => {
  return (
    <>
      <Cubes
        gridCols={18}
        gridRows={11}
        cellGap={18}
        maxAngle={50}
        radius={3.2}
        rippleSpeed={2.2}
      />
      <div className="bg-layer bg-vignette pointer-events-none" />
    </>
  )
}

export default Background
