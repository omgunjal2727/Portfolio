import React from "react"
import { withPrefix } from "gatsby"
import Layout from "../../components/layout"
import SEO from "../../components/seo"
import Fade from "../../components/animations/Fade"
import videoMedia from "../../images/featuredProjects/Dextrah-RGB on LeapHand Xarm Sim2Real/dextrah.mp4"
import "../../css/worksiteStyle.scss"

export default function DextrahDetail() {
  return (
    <Layout>
      <SEO title="DextrAH-RGB: Reactive Sim2Real via Geometric Fabrics — Om Gunjal" />
      <div className="project-detail-page">
        <div className="detail-container">
          <a href={withPrefix("/#featured-grid")} className="back-btn">
            ← Back to Featured Projects
          </a>

          <Fade bottom>
            <div className="detail-header">
              <div className="detail-tag-row">
                <span className="badge">NVIDIA Isaac Lab</span>
                <span className="badge">Geometric Fabrics</span>
                <span className="badge">DAgger Distillation</span>
                <span className="badge">7-DoF xArm7</span>
                <span className="badge">16-DoF LEAP Hand</span>
              </div>
              <h1>DextrAH-RGB: Safe, Reactive Sim2Real via Geometric Fabrics</h1>
              <h2>Collision-Free High-Frequency Tracking in a Reduced 5D PCA Manifold</h2>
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
                    Conducted at RRC, IIIT Hyderabad under Prof. Dr. Spandan Roy & Soham Patil. The research tackles the challenge of deploying end-to-end visuomotor policies onto a combined 23-DoF system (7-DoF xArm7 + 16-DoF LEAP Hand) safely and reactively under low motor torque limits.
                  </p>
                </div>

                <div className="section-block">
                  <h3>The Challenge</h3>
                  <p>
                    In high-DoF manipulators, raw neural network outputs can produce erratic accelerations, risking self-collisions, workspace damage, or motor current trips during physical deployment.
                  </p>
                </div>

                <div className="section-block">
                  <h3>Solution & Technical Contributions</h3>
                  <ul>
                    <li><strong>DAgger Distillation:</strong> Trained state-based oracle teacher policies with privileged environment states, distilling them into vision-based student policies.</li>
                    <li><strong>5D PCA Action Manifold:</strong> Mapped finger joint trajectories into a 5D Principal Component Analysis (PCA) manifold governed by Geometric Fabrics.</li>
                    <li><strong>Mathematical Safety Guarantees:</strong> Integrated Riemannian motion policies ensuring smooth, bounded acceleration and collision-free reactive avoidance.</li>
                  </ul>
                </div>

                <div className="section-block">
                  <h3>Key Results</h3>
                  <p>
                    Delivered stable, zero-shot physical transfer with zero collisions or over-current trip faults, demonstrating that Geometric Fabrics can safely constrain end-to-end visuomotor policies in the physical world.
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
                  <span className="label">Manipulator</span>
                  <span className="value">xArm7 + 16-DoF LEAP Hand</span>
                </div>
                <div className="spec-item">
                  <span className="label">Frameworks</span>
                  <span className="value">Isaac Lab, PyTorch, ROS 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}