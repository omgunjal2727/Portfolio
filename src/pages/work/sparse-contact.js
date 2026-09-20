import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/Sparse Contact Estimation/sparseestimation.mp4"
import "../../css/worksiteStyle.scss"

export default function SparseContactDetail() {
  return (
    <Layout>
      <SEO title="NoContactNoWorries: Vision-Based Contact Estimation — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">PyTorch</span>
                <span className="badge">Causal Transformers</span>
                <span className="badge">RGB-D Vision</span>
                <span className="badge">Proprioception</span>
                <span className="badge">Tactile Estimation</span>
              </div>
              <h1>NoContactNoWorries: Vision-Based Contact Estimation</h1>
              <h2>Scaling from Sparse to Dense Pseudo-Tactile Sensing for Dexterous Manipulation</h2>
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
                    Physical hardware tactile sensors are expensive, fragile, and mechanically difficult to maintain. At RRC, IIIT Hyderabad, I contributed to <strong>NoContactNoWorries</strong>, a framework that acts as a "virtual tactile sensor," predicting physical contact purely from ego-centric vision and the robot's own proprioception.
                  </p>
                </div>

                <div className="section-block">
                  <h3>The Challenge</h3>
                  <p>
                    During contact-rich dexterous manipulation (e.g. in-hand object re-orientation), fingers constantly occlude the camera view. The policy needs precise contact state timing without relying on fragile physical tactile skins.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Solution & Technical Contributions</h3>
                  <ul>
                    <li><strong>Causal Cross-Attention Transformer:</strong> Fused temporal RGB-D vision tokens with joint positions and velocities over a sliding temporal window to infer contact.</li>
                    <li><strong>Policy Integration:</strong> Replaced oracle simulation touch sensors with the predicted pseudo-tactile signal during downstream reinforcement learning for in-hand object reorientation.</li>
                    <li><strong>Ongoing Work:</strong> Currently leading research to scale the model from sparse fingertip predictions to full-hand dense contact mesh estimation.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Key Results</h3>
                  <p>
                    Achieved direct sim-to-real policy transfer for contact-aware in-hand manipulation without requiring physical tactile sensors, drastically reducing hardware setup complexity and failure points.
                  </p>
                </div>
              </Fade>
            </div>

            <div className="detail-sidebar">
              <div className="spec-card">
                <h4>System Specs</h4>
                <div className="spec-item">
                  <span className="label">Institution</span>
                  <span className="value">RRC, IIIT Hyderabad</span>
                </div>
                <div className="spec-item">
                  <span className="label">Role</span>
                  <span className="value">Research Intern</span>
                </div>
                <div className="spec-item">
                  <span className="label">Architecture</span>
                  <span className="value">Causal Multi-Modal Transformer</span>
                </div>
                <div className="spec-item">
                  <span className="label">Modality</span>
                  <span className="value">RGB-D + Joint Proprioception</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}