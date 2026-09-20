import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/AnyviewDex/anyviewdex.mp4"
import "../../css/worksiteStyle.scss"

export default function AnyviewDexDetail() {
  return (
    <Layout>
      <SEO title="AnyViewDex: View-Invariant Dexterous Manipulation — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">NVIDIA Isaac Lab</span>
                <span className="badge">PyTorch</span>
                <span className="badge">DAgger Distillation</span>
                <span className="badge">xArm7</span>
                <span className="badge">16-DoF LEAP Hand</span>
              </div>
              <h1>AnyViewDex: View-Invariant Dexterous Manipulation</h1>
              <h2>Zero-Shot Grasping from Monocular RGB via Asymmetric 3D Supervision</h2>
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
                    Current robot vision policies are extremely brittle—if you bump or tilt the camera, the robot often fails. At RRC, IIIT Hyderabad, we developed <strong>AnyViewDex</strong>, a framework that enables an xArm7 paired with a 16-DoF LEAP Hand to perform contact-rich dexterous manipulation from arbitrary viewpoints using only a single uncalibrated monocular RGB camera (no depth sensors required).
                  </p>
                </div>

                <div className="section-block">
                  <h3>The Challenge</h3>
                  <p>
                    Extracting 3D spatial awareness from 2D images typically demands point clouds or depth sensors, which suffer from noise, missing points, and severe self-occlusions during finger-object interactions. Standard 2D visual representations collapse when camera angles change dynamically.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Solution & Technical Contributions</h3>
                  <ul>
                    <li><strong>Real2Sim2Real Workflow:</strong> Built highly parallelized simulation environments in NVIDIA Isaac Lab.</li>
                    <li><strong>Asymmetric Distillation:</strong> Implemented a Teacher-Student policy distillation framework (DAgger) where the privileged simulation teacher accesses full 3D ground truth.</li>
                    <li><strong>3D Geometric Supervision:</strong> Injected privileged geometric supervision during training to prevent spatial collapse of 2D visual tokens, forcing the network to internalize 3D geometry from 2D pixels.</li>
                    <li><strong>Zero-Shot Real Hardware Deployment:</strong> Evaluated the student policy on real hardware completely zero-shot, using purely RGB observations at inference.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Key Results</h3>
                  <p>
                    Achieved an unprecedented <strong>76.7% zero-shot grasping success rate</strong> across 8 unseen objects and 6 heavily shifted, uncalibrated viewpoints on an xArm7 equipped with a 16-DoF LEAP Hand.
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
                  <span className="value">Co-Author & Research Intern</span>
                </div>
                <div className="spec-item">
                  <span className="label">Hardware</span>
                  <span className="value">xArm7 + 16-DoF LEAP Hand</span>
                </div>
                <div className="spec-item">
                  <span className="label">Simulation</span>
                  <span className="value">NVIDIA Isaac Lab</span>
                </div>
                <div className="spec-item">
                  <span className="label">Core Metric</span>
                  <span className="value">76.7% Success on Unseen Views</span>
                </div>
                <div className="action-links">
                  <a href="https://robotics.iiit.ac.in/" target="_blank" rel="noopener noreferrer" className="external-btn">
                    Visit Lab Page ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}