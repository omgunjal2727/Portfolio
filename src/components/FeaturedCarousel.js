import React, { useState, useEffect, useRef } from "react"
import Fade from "./animations/Fade"
import { Carousel } from "react-bootstrap"
import { useLanguage } from "../contexts/LanguageContext"
import data, { getText } from "../data"
import "../styles/featuredCarousel.scss"

// Direct Video Media Imports for the 8 Featured Projects
import anyviewDexVid from "../images/featuredProjects/AnyviewDex/anyviewdex.mp4"
import sparseEstVid from "../images/featuredProjects/Sparse Contact Estimation/sparseestimation.mp4"
import maniwhereVid from "../images/featuredProjects/Maniwhere View Invariant Manipulation/Maniwheree.mp4"
import dextrahVid from "../images/featuredProjects/Dextrah-RGB on LeapHand Xarm Sim2Real/dextrah.mp4"
import robocon2026Vid from "../images/featuredProjects/DD ROBOCON 2026/robocon2026.mp4"
import robocon2025Vid from "../images/featuredProjects/DD ROBOCON 2025/robocon25.mp4"
import robocon2024Vid from "../images/featuredProjects/DD ROBOCON 2024/robocon2024.mp4"
import robocon2023Vid from "../images/featuredProjects/DD ROBOCON 2023/robocon2023.mp4"

const FeaturedCarousel = () => {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = useRef({});

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const mediaMap = {
    anyviewDexVid,
    sparseEstVid,
    maniwhereVid,
    dextrahVid,
    robocon2026Vid,
    robocon2025Vid,
    robocon2024Vid,
    robocon2023Vid
  };

  const carouselItems = data.featuredCarouselItems.map(item => ({
    ...item,
    media: mediaMap[item.media] || anyviewDexVid,
    title: getText(item.title, language),
    subtitle: getText(item.subtitle, language),
    description: getText(item.description, language)
  }));

  const handleCarouselSelect = (selectedIndex) => {
    setActiveIndex(selectedIndex);
    const currentVideo = videoRefs.current[selectedIndex];
    if (currentVideo && currentVideo.tagName === 'VIDEO') {
      currentVideo.play().catch(() => {});
    }
  };

  return (
    <div className="section" id="featured-projects">
      <div className="container">
        <Fade bottom cascade distance="20px">
          <h1>{getText(data.sections.featuredProjects, language)}</h1>
        </Fade>
        
        <div className="carousel-section-wrapper">
          <div className="carousel-container">
            <Carousel 
              className="featured-carousel-player"
              activeIndex={activeIndex}
              onSelect={handleCarouselSelect}
              interval={4500}
              touch={true}
              indicators={!isMobile}
              controls={true}
              slide={true}
              wrap={true}
              variant="dark"
            >
              {carouselItems.map((item, index) => {
                // Only load source if active or adjacent (saves 70% bandwidth)
                const isNearActive = 
                  index === activeIndex || 
                  index === (activeIndex + 1) % carouselItems.length ||
                  index === (activeIndex - 1 + carouselItems.length) % carouselItems.length;

                return (
                  <Carousel.Item key={index}>
                    <div className="carousel-media-frame">
                      {isNearActive ? (
                        <video
                          ref={el => videoRefs.current[index] = el}
                          className="carousel-fixed-media"
                          src={item.media}
                          autoPlay={index === activeIndex}
                          muted
                          loop
                          playsInline
                          preload={index === activeIndex ? "metadata" : "none"}
                        />
                      ) : (
                        <div style={{ width: "100%", height: "100%", background: "#000000" }} />
                      )}
                    </div>
                    <Carousel.Caption className="carousel-caption">
                      <h3>{item.title}</h3>
                      <p style={{ fontWeight: "600", marginBottom: "4px" }}>{item.subtitle}</p>
                      <p>{item.description}</p>
                    </Carousel.Caption>
                  </Carousel.Item>
                );
              })}
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeaturedCarousel