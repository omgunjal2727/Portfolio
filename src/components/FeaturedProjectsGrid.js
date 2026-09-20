import React, { useState, useEffect, useRef } from "react"
import { navigate } from "gatsby"
import Fade from "./animations/Fade"
import { useLanguage } from "../contexts/LanguageContext"
import data, { getText } from "../data"
import "../styles/featuredGrid.scss"

// Media imports for the 8 cards
import anyviewDexVid from "../images/featuredProjects/AnyviewDex/anyviewdex.mp4"
import sparseEstVid from "../images/featuredProjects/Sparse Contact Estimation/sparseestimation.mp4"
import maniwhereVid from "../images/featuredProjects/Maniwhere View Invariant Manipulation/Maniwheree.mp4"
import dextrahVid from "../images/featuredProjects/Dextrah-RGB on LeapHand Xarm Sim2Real/dextrah.mp4"
import robocon2026Hero from "../images/featuredProjects/DD ROBOCON 2026/robocon2026siderun.mp4"
import robocon2025Hero from "../images/featuredProjects/DD ROBOCON 2025/dunk.mp4"
import robocon2024Hero from "../images/featuredProjects/DD ROBOCON 2024/robocon2024.mp4"
import robocon2023Hero from "../images/featuredProjects/DD ROBOCON 2023/robocon2023.mp4"

const isVideoFile = (url) => {
  if (!url) return false;
  return ['.mp4', '.webm', '.mov'].some(ext => url.toLowerCase().endsWith(ext));
};

// Lazy Video Card Component
const LazyCardMedia = ({ mediaSource, isVideo, title }) => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" } // Starts loading 250px before scrolling into view
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="card-visual-frame" ref={containerRef}>
      {mediaSource ? (
        isVideo ? (
          shouldLoad ? (
            <video
              src={mediaSource}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <div style={{ width: "100%", height: "100%", background: "#0d0e12" }} />
          )
        ) : (
          <img 
            src={mediaSource} 
            alt={title} 
            loading="lazy" 
          />
        )
      ) : (
        <div className="schematic-canvas-placeholder">
          <span className="crosshair top-left">+</span>
          <span className="crosshair top-right">+</span>
          <span className="crosshair bottom-left">+</span>
          <span className="crosshair bottom-right">+</span>
        </div>
      )}
    </div>
  );
};

const FeaturedProjectsGrid = () => {
  const { language } = useLanguage();

  const mediaMap = {
    anyviewDexVid,
    sparseEstVid,
    maniwhereVid,
    dextrahVid,
    robocon2026Vid: robocon2026Hero,
    robocon2025Vid: robocon2025Hero,
    robocon2024Vid: robocon2024Hero,
    robocon2023Vid: robocon2023Hero
  };

  const handleCardClick = (slug) => {
    navigate(slug);
  };

  return (
    <div className="section" id="featured-grid">
      <div className="container">
        <Fade bottom cascade distance="20px">
          <div className="featured-section-header">
            <span className="section-kicker">SELECTED WORKS</span>
            <h1>{getText(data.sections.featuredGrid, language)}</h1>
          </div>
        </Fade>

        {/* 2-Column Artistic Grid */}
        <div className="featured-two-column-grid">
          <Fade bottom cascade distance="25px">
            {data.featuredProjectsGrid.map((project, index) => {
              const projectNumber = String(index + 1).padStart(2, "0");
              const mediaSource = mediaMap[project.mediaKey];
              const isVideo = isVideoFile(mediaSource);

              return (
                <div
                  key={project.id}
                  className="artistic-project-card"
                  onClick={() => handleCardClick(project.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleCardClick(project.slug);
                    }
                  }}
                >
                  {/* Top Meta: Index Number & Sleek Arrow */}
                  <div className="card-top-bar">
                    <span className="card-index">{projectNumber}</span>
                    <span className="card-arrow">↗</span>
                  </div>

                  {/* Lazy-loaded Visual Artwork */}
                  <LazyCardMedia
                    mediaSource={mediaSource}
                    isVideo={isVideo}
                    title={getText(project.title, language)}
                  />

                  {/* Editorial Content */}
                  <div className="card-content-area">
                    <h3 className="project-title">{getText(project.title, language)}</h3>
                    <h4 className="project-subtitle">{getText(project.subtitle, language)}</h4>
                    <p className="project-summary">{getText(project.summary, language)}</p>

                    {/* Tech Stack */}
                    <div className="project-tech-row">
                      {project.tags.map((tag, idx) => (
                        <React.Fragment key={idx}>
                          <span className="tech-name">{tag}</span>
                          {idx < project.tags.length - 1 && <span className="tech-divider">/</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjectsGrid;