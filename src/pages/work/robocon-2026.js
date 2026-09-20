import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/DD ROBOCON 2026/robocon2026.mp4"
import "../../css/worksiteStyle.scss"

export default function Robocon2026Detail() {
  return (
    <Layout>
      <SEO title="DD Robocon 2026: Autonomous Step-Climbing Robot — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">DD Robocon 2026</span>
                <span className="badge">All India Rank 2</span>
                <span className="badge">STM32</span>
                <span className="badge">Mecanum Drive</span>
                <span className="badge">ODrive</span>
              </div>
              <h1>DD Robocon 2026: Step-Climbing Autonomous Robot</h1>
              <h2>Autonomous Step Negotiation, Dynamic Route Decision-Making & Payload Handling</h2>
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
                    Robot 2 (R2) was MIT-TECHTEAM's fully autonomous robot built for the DD Robocon 2026 national competition. The system was designed to climb elevation steps and autonomously select target payloads and transit routes without human intervention.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Technical Architecture & Engineering</h3>
                  <ul>
                    <li><strong>Autonomous Decision-Making:</strong> Programmed an onboard algorithmic routine in STM32 microcontrollers that chose arena paths and optimal box payloads dynamically.</li>
                    <li><strong>Drive & Navigation:</strong> Powered by a four-wheel mecanum drive using IG42 motors, paired with closed-loop distance sensor arrays, IMU heading corrections, and tracking odometry.</li>
                    <li><strong>Step-Climbing Actuation:</strong> Designed heavy-duty lifting linkage driven by ODrive brushless motor controllers to negotiate arena steps smoothly.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Competition Results</h3>
                  <p>
                    Secured <strong>All India Rank 2 (AIR 2)</strong> among 100+ participating universities across the nation, validating the autonomy stack under strict tournament conditions.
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
                  <span className="value">All India Rank 2 (AIR 2)</span>
                </div>
                <div className="spec-item">
                  <span className="label">Drive</span>
                  <span className="value">4-Wheel Mecanum (IG42)</span>
                </div>
                <div className="spec-item">
                  <span className="label">Embedded Brain</span>
                  <span className="value">STM32 Microcontrollers</span>
                </div>
                <div className="spec-item">
                  <span className="label">Actuation</span>
                  <span className="value">ODrive Motor Drivers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}