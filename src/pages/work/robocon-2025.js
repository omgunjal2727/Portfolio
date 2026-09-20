import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/DD ROBOCON 2025/dunk.mp4"
import "../../css/worksiteStyle.scss"

export default function Robocon2025Detail() {
  return (
    <Layout>
      <SEO title="DD Robocon 2025: Autonomous Dunk Robot — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">DD Robocon 2025</span>
                <span className="badge">Only Team to Dunk</span>
                <span className="badge">ROS 2</span>
                <span className="badge">AMCL & LiDAR</span>
                <span className="badge">ODrive</span>
              </div>
              <h1>DD Robocon 2025: Autonomous Dunk Robot</h1>
              <h2>LiDAR-Based Autonomous Aiming & High-Torque Launch Mechanisms</h2>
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
                    Built for the DD Robocon 2025 basketball theme. I developed an automated aiming system using 2D LiDAR and AMCL localization in ROS 2 that calculated the exact parabolic trajectory, release angle, and launch velocity needed to score into the elevated basket from any position on the court.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Engineering & Mechanical Architecture</h3>
                  <ul>
                    <li><strong>Auto-Aiming Algorithm:</strong> Real-time distance and orientation calculations using ROS 2 AMCL feeding parabolic trajectory equations.</li>
                    <li><strong>Dunk Mechanism:</strong> High-acceleration launch and elevation assembly powered by high-current ODrive controllers and brushless motors.</li>
                    <li><strong>Embedded Brain:</strong> STM32 master controller managing low-level safety limits and IMU angle stabilization.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Competition Results</h3>
                  <p>
                    MIT-TECHTEAM was <strong>the only team at DD Robocon 2025 capable of and successfully completing a dunk</strong> in competition.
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
                  <span className="label">Distinction</span>
                  <span className="value">Only Team in India to Dunk</span>
                </div>
                <div className="spec-item">
                  <span className="label">Perception</span>
                  <span className="value">2D LiDAR + AMCL in ROS 2</span>
                </div>
                <div className="spec-item">
                  <span className="label">Drive</span>
                  <span className="value">Three-Wheel Omni (Maxon Motors)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}