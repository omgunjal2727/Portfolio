import React from "react"
import Fade from "./animations/Fade"
import { useLanguage } from "../contexts/LanguageContext"
import data, { getText } from "../data"
import "../styles/memories.scss"

const Memories = () => {
  const { language } = useLanguage();

  return (
    <div className="section memories-full-section" id="memories">
      {/* Header with artistic kicker */}
      <div className="memories-title-wrapper">
        <Fade bottom cascade distance="20px">
          <span className="memories-kicker">SNAPSHOTS // ROBOCON, FIELD LABS & PODIUMS</span>
          <h1>{getText(data.sections.memories, language)}</h1>
        </Fade>
      </div>

      {/* Darkroom Studio Pinboard Canvas */}
      <div className="artboard-canvas-full">
        <div className="canvas-backdrop-glow" />
        <div className="artboard-grid">
          <Fade bottom cascade distance="20px">
            {data.memories.map((photo, index) => (
              <div 
                key={photo.id || index} 
                className={`artistic-photo-card tilt-${(index % 6) + 1}`}
              >
                {/* Mini metallic push-pin accent */}
                <span className="push-pin" />

                <div className="photo-wrapper">
                  <img 
                    src={photo.mediaSrc} 
                    alt={`Memory ${index + 1}`} 
                    loading="lazy" 
                  />
                </div>
              </div>
            ))}
          </Fade>
        </div>
      </div>
    </div>
  )
}

export default Memories