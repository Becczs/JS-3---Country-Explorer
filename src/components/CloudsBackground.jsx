import { useEffect, useRef } from "react"
import CLOUDS from "vanta/dist/vanta.clouds.min"
import * as THREE from "three"

const CloudsBackground = ({ children }) => {
  const vantaRef = useRef(null)

  useEffect(() => {
    const vantaEffect = CLOUDS({
      el: vantaRef.current,
      THREE,
      mouseControls: true,
      touchControls: true,
      skyColor: 0x87ceeb,   
      cloudColor: 0xffffff, 
      speed: 0.8
    })

    return () => {
      if (vantaEffect) vantaEffect.destroy()
    }
  }, [])

  return (
    <>
      <div
        ref={vantaRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1 
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </>
  )
}

export default CloudsBackground
