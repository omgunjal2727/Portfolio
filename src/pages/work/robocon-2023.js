import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/DD ROBOCON 2023/robocon2023.mp4"
import "../../css/worksiteStyle.scss"

export default function Robocon2023Detail() {
  return (
    <Layout>
      <SEO title="DD Robocon 2023: Pole-Casting & Ring-Scoring Robot — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">DD Robocon 2023</span>
                <span className="badge">All India Rank 2</span>
                <span className="badge">CAN Bus 2.0B</span>
                <span className="badge">Altium Designer</span>
                <span className="badge">Pneumatic Actuation</span>
              </div>
              <h1>DD Robocon 2023: Pole-Casting & Ring-Scoring Robot</h1>
              <h2>Deterministic CAN Networks, Custom Power PCBs & High-Velocity Ring Ejection</h2>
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
                    Built for the DD Robocon 2023 Chek-Dong challenge. I spearheaded the embedded electronics architecture, sensor synchronization, and PCB layout for our tournament robot, engineered to cast rings onto designated scoring poles with high speed and repeatability.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Engineering Contributions</h3>
                  <ul>
                    <li><strong>Deterministic CAN 2.0B Bus:</strong> Synchronized multiple brushless BLDC motor drives and optical wheel encoders without bus contention.</li>
                    <li><strong>Custom 4-Layer Power PCBs:</strong> Designed transient-protected power distribution and logic breakout boards in Altium Designer.</li>
                    <li><strong>Pneumatic Triggering:</strong> Calibrated electronic solenoid triggers for instantaneous ring release and pole scoring.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Competition Results</h3>
                  <p>
                    Finished as <strong>All India Rank 2 (AIR 2)</strong> national runners-up among 100+ competing universities.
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
                  <span className="label">Communication</span>
                  <span className="value">CAN 2.0B Protocol</span>
                </div>
                <div className="spec-item">
                  <span className="label">PCB Design</span>
                  <span className="value">Altium Designer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}