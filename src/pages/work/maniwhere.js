import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/Maniwhere View Invariant Manipulation/Maniwheree.mp4"
import "../../css/worksiteStyle.scss"

export default function ManiwhereDetail() {
  return (
    <Layout>
      <SEO title="Maniwhere: Sim2Real View-Invariant Manipulation — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">MuJoCo</span>
                <span className="badge">PPO</span>
                <span className="badge">ROS 2</span>
                <span className="badge">Domain Randomization</span>
                <span className="badge">LEAP Hand</span>
              </div>
              <h1>Maniwhere: Sim2Real View-Invariant Manipulation</h1>
              <h2>Overcoming Low-Torque and Friction Constraints on Physical LEAP Hands</h2>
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
                    Deploying reinforcement learning policies onto physical multi-fingered hands is challenging due to the reality gap. This project focused on creating high-fidelity simulation environments and robust transfer pipelines to bring Maniwhere visuomotor policies onto real hardware.
                  </p>
                </div>

                <div className="section-block">
                  <h3>The Challenge</h3>
                  <p>
                    Low-cost robotic hands like the LEAP hand exhibit motor continuous current limitations, non-linear gear friction, and joint backlash that naive physics engines fail to replicate, causing policies to stall or burn out motors.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Solution & Technical Contributions</h3>
                  <ul>
                    <li><strong>MuJoCo Simulation from Scratch:</strong> Built customized kinematic and dynamic MuJoCo environments modeling exact hand contact parameters.</li>
                    <li><strong>System Identification & ADR:</strong> Calibrated damping coefficients and applied aggressive Automatic Domain Randomization over friction, mass, and torque limits.</li>
                    <li><strong>Multi-View Objective:</strong> Embedded contrastive learning objectives ensuring vision backbones maintain invariant representations under shifting visual perspectives.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Key Results</h3>
                  <p>
                    Successfully achieved contact-rich manipulation on physical hardware without exceeding continuous motor current limits, proving that structured domain randomization bridges the sim-to-real gap for under-actuated hands.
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
                  <span className="label">Physics Engine</span>
                  <span className="value">MuJoCo</span>
                </div>
                <div className="spec-item">
                  <span className="label">RL Algorithm</span>
                  <span className="value">PPO with ADR</span>
                </div>
                <div className="spec-item">
                  <span className="label">Target Platform</span>
                  <span className="value">16-DoF LEAP Hand</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}