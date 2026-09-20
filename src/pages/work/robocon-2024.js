import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/DD ROBOCON 2024/robocon2024.mp4"
import "../../css/worksiteStyle.scss"

export default function Robocon2024Detail() {
  return (
    <Layout>
      <SEO title="DD Robocon 2024: Ball Sorting & Storage Robot — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">DD Robocon 2024</span>
                <span className="badge">All India Rank 3</span>
                <span className="badge">ROS 2 & Nav2</span>
                <span className="badge">YOLOv8</span>
                <span className="badge">STM32</span>
              </div>
              <h1>DD Robocon 2024: Ball Sorting & Storage Robot</h1>
              <h2>Autonomous Detection, Nav2 Silo Alignment, and Dual-Belt Handling</h2>
            </div>
          </Fade>

          <Fade bottom>
            <div className="detail-media-card">
              <video src={videoMedia} autoPlay muted loop playsInline />
            </div>
          </Fade>

          <div className="detail-body-grid">
            <div className="detail-main-content">
              <Fade bottom>
                <div className="section-block">
                  <h3>Project Overview</h3>
                  <p>
                    Robot 2 (R2) was a fully autonomous system built for DD Robocon 2024 to detect, selectively pick up, and deposit balls into elevated storage silos with zero human intervention.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Technical Architecture</h3>
                  <ul>
                    <li><strong>Decoupled Architecture:</strong> An HP Mini PC executed ROS 2 Nav2 path planning, behavior trees, and YOLOv8 computer vision in parallel with an STM32 low-level motor and odometry subsystem.</li>
                    <li><strong>Holonomic Mobility:</strong> Three-wheel omnidirectional chassis with Maxon motors, calibrated IMU, and optical tracking odometry for millimetric positioning.</li>
                    <li><strong>Dual-Belt Storage Mechanism:</strong> Picked, oriented, and sorted balls into respective silos cleanly during fast-paced match routines.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Competition Results</h3>
                  <p>
                    Earned <strong>All India Rank 3 (AIR 3)</strong> nationally, flawlessly executing the entire autonomous loop in match play.
                  </p>
                </div>
              </Fade>
            </div>

            <div className="detail-sidebar">
              <div className="spec-card">
                <h4>System Specs</h4>
                <div className="spec-item">
                  <span className="label">Team</span>
                  <span className="value">MIT Tech Team</span>
                </div>
                <div className="spec-item">
                  <span className="label">Award</span>
                  <span className="value">All India Rank 3 (AIR 3)</span>
                </div>
                <div className="spec-item">
                  <span className="label">Vision</span>
                  <span className="value">OpenCV + YOLOv8</span>
                </div>
                <div className="spec-item">
                  <span className="label">Navigation</span>
                  <span className="value">ROS 2 Nav2 Behavior Tree</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}