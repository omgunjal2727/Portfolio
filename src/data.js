// Skills Icons
import clangIcon from "./images/skillsIcon/C_lang.png"
import rosIcon from "./images/skillsIcon/ROS.jpg"
import openCVIcon from "./images/skillsIcon/OpenCV.png"
import RPIIcon from "./images/skillsIcon/CPU.svg"
import SolidworksIcon from "./images/skillsIcon/CAD.svg"
import codeIcon from "./images/skillsIcon/code.svg"
import isaacsIcon from "./images/skillsIcon/isaacsim.png"
import roverIcon from "./images/backgroundIcons/rover2.svg" // Robotic car/rover icon

// Memories (9 images from src/images/memories/)
import mem1 from "./images/memories/memory1.jpeg"
import mem2 from "./images/memories/memory2.jpeg"
import mem3 from "./images/memories/memory3.jpeg"
import mem4 from "./images/memories/memory4.jpeg"
import mem6 from "./images/memories/memory6.jpeg"
import mem7 from "./images/memories/memory7.jpeg"
import mem8 from "./images/memories/memory8.jpeg"
import mem9 from "./images/memories/memory9.jpeg"
import mem10 from "./images/memories/memory10.jpeg"

// Social Icons
import githubIcon from "./images/contactIcon/github.jpeg"
import linkedinIcon from "./images/contactIcon/linkedin.png"

// Company / Lab Logos
import mttLogo from "./images/company/MTTlogo.jpg"
import rrcLogo from "./images/company/RRClogo.jpeg"
import oleeSpaceLogo from "./images/company/olespace.jpeg"

// Project Videos / Photos
import oleeSpaceVideo from "./images/workPhotos/khazanah.mp4"
import mttRobotVideo from "./images/school/MTTlab.jpeg"
import isaacQuadrupedVideo from "./images/school/RCClab.jpeg"

// Helper function that safely resolves English strings across all components
export const getText = (text) => {
  if (typeof text === 'string') return text;
  if (text && typeof text === 'object') return text.en || Object.values(text)[0] || '';
  return text || '';
};

const siteData = {
  seo: {
    title: "Om Sanjay Gunjal — Robotics & AI Portfolio",
    resumeTitle: "Resume",
    description: "Personal portfolio of Om Sanjay Gunjal — Robotics & AI Engineer specializing in GPU simulation, sim-to-real transfer, dexterous manipulation, and embedded hardware."
  },

  name: "Om Sanjay Gunjal",

  headerParagraph: "I am a Robotics & AI Researcher passionate about embodied AI, robot learning, sim-to-real transfer, dexterous manipulation, and embedded hardware. I enjoy building policies and systems that move from simulation to real-world robots.",

  nav: {
    home: "Home",
    featured: "Featured",
    achievements: "Achievements",
    experience: "Experience",
    memories: "Memories",
    skills: "Skills",
    contact: "Contact",
    resume: "Resume"
  },

  // 1. COLLECTION OF MEMORIES (9 images, no labels)
  memories: [
    { id: 1, mediaSrc: mem1 },
    { id: 2, mediaSrc: mem2 },
    { id: 3, mediaSrc: mem3 },
    { id: 4, mediaSrc: mem4 },
    { id: 5, mediaSrc: mem6 },
    { id: 6, mediaSrc: mem7 },
    { id: 7, mediaSrc: mem8 },
    { id: 8, mediaSrc: mem9 },
    { id: 9, mediaSrc: mem10 }
  ],

  sections: {
    featuredGrid: "Featured Projects",
    featuredProjects: "Simulation & Dynamics Reel",
    achievements: "Achievements & Other Projects",
    experience: "Work & Research Experience",
    memories: "Collection of Memories",
    skills: "Technical Skills",
    contact: "Get In Touch"
  },

  buttons: {
    explore: "Explore",
    readMore: "Read More",
    viewDetails: "Case Study →",
    close: "Close"
  },

  footer: {
    madeBy: "Made by"
  },

  contactEmail: "omgunjalmtt@gmail.com",

  // 2. FEATURED PROJECTS GRID (All 8 Core Projects Intact)
  featuredProjectsGrid: [
    {
      id: "anyviewdex",
      slug: "/work/anyviewdex",
      mediaKey: "anyviewDexVid",
      isVideo: true,
      title: "AnyViewDex: View-Invariant Dexterous Manipulation",
      subtitle: "Zero-Shot Grasping from Monocular RGB | RRC, IIIT Hyderabad",
      summary: "Asymmetric teacher-student distillation in Isaac Lab injecting 3D geometric supervision to achieve a 76.7% zero-shot success rate across 8 unseen objects and 6 uncalibrated angles without depth.",
      tags: ["Isaac Lab", "PyTorch", "DAgger", "xArm7", "16-DoF LEAP Hand"]
    },
    {
      id: "sparse-contact",
      slug: "/work/sparse-contact",
      mediaKey: "sparseEstVid",
      isVideo: true,
      title: "NoContactNoWorries: Vision-Based Contact Estimation",
      subtitle: "Sparse to Dense contact estimation for dexterous manipulation | RRC, IIIT Hyderabad",
      summary: "NoContactNoWorries framework, which fuses ego-centric RGB-D and proprioception to infer binary contact states. Since then, I have been contributing to the effort to scale this concept from sparse to dense contact prediction, allowing us to bypass the need for fragile physical tactile sensors during complex in-hand manipulation",
      tags: ["PyTorch", "Transformers", "RGB-D", "Proprioception", "Tactile Perception"]
    },
    {
      id: "maniwhere",
      slug: "/work/maniwhere",
      mediaKey: "maniwhereVid",
      isVideo: true,
      title: "Maniwhere:  View-Invariant Manipulation Implemented Learning to Manipulate Anywhere",
      subtitle: "View Invariance using Depth for manipulation | RRC, IIIT Hyderabad",
      summary: "A Visual Generalizable Framework For Reinforcement Learning which uses Mujoco to understand the progress of the current view invariance field. which was also used as baseline for anyviewdex.",
      tags: ["MuJoCo", "PPO", "View invariance", "Domain Randomization", "LEAP Hand"]
    },
    {
      id: "dextrah",
      slug: "/work/dextrah",
      mediaKey: "dextrahVid",
      isVideo: true,
      title: "DextrAH-RGB: Safe, Reactive Sim2Real via Geometric Fabrics",
      subtitle: "Collision-Free Manipulation in 5D PCA Space | RRC, IIIT Hyderabad",
      summary: "Transferred visuomotor policies to physical 7-DoF xArm7 and 16-DoF LEAP Hand, mapping high-dimensional trajectories to a 5D PCA manifold governed by Geometric Fabrics for guaranteed reactive safety.",
      tags: ["NVIDIA Isaac Lab", "Geometric Fabrics", "DAgger", "PPO", "xArm7"]
    },
    {
      id: "robocon-2026",
      slug: "/work/robocon-2026",
      mediaKey: "robocon2026Vid",
      isVideo: true,
      title: "DD Robocon 2026: Step-Climbing Autonomous Robot",
      subtitle: "All India Rank 2 (AIR 2) | MIT Tech Team",
      summary: "Engineered full autonomy, dynamic route decision algorithm, and ODrive actuator drivers for a custom step-climbing mecanum robot competing against 100+ national universities.",
      tags: ["STM32", "Mecanum Drive", "Odometry", "ODrive", "Autonomous Navigation"]
    },
    {
      id: "robocon-2025",
      slug: "/work/robocon-2025",
      mediaKey: "robocon2025Vid",
      isVideo: true,
      title: "DD Robocon 2025: Autonomous Dunk Robot",
      subtitle: "Only Team in India to Perform a Dunk | MIT Tech Team",
      summary: "Engineered an automatic aiming system using LiDAR and AMCL in ROS 2 computing real-time shot angle and power, paired with high-torque ODrive drivers—the sole team to complete a dunk.",
      tags: ["ROS 2", "AMCL", "LiDAR", "STM32", "ODrive"]
    },
    {
      id: "robocon-2024",
      slug: "/work/robocon-2024",
      mediaKey: "robocon2024Vid",
      isVideo: true,
      title: "DD Robocon 2024: Ball Sorting & Storage Robot",
      subtitle: "All India Rank 3 (AIR 3) | MIT Tech Team",
      summary: "Autonomous 3-wheel holonomic robot running ROS 2 Nav2, YOLOv8 vision detection, and dual-belt pick-and-place with a distributed HP mini PC and STM32 architecture.",
      tags: ["ROS 2", "Nav2", "YOLOv8", "OpenCV", "STM32"]
    },
    {
      id: "robocon-2023",
      slug: "/work/robocon-2023",
      mediaKey: "robocon2023Vid",
      isVideo: true,
      title: "DD Robocon 2023: Pole-Casting & Ring-Scoring Robot",
      subtitle: "All India Rank 2 (AIR 2) | MIT Tech Team",
      summary: "Built high-speed ring tossing and pole placement robot utilizing deterministic CAN 2.0B bus, custom high-current power distribution boards, and high-velocity pneumatic actuators.",
      tags: ["CAN Bus", "STM32", "Altium Designer", "C/C++", "Pneumatics"]
    }
  ],

  // 3. FEATURED CAROUSEL REEL (All 8 Dynamic Reels Intact)
  featuredCarouselItems: [
    {
      media: "anyviewDexVid",
      type: "video",
      title: "AnyViewDex: View-Invariant Dexterous Manipulation",
      subtitle: "76.7% Zero-Shot Success Across 8 Unseen Objects & 6 Novel Angles",
      description: "Asymmetric teacher-student distillation in NVIDIA Isaac Lab. Privileged 3D geometric supervision prevents visual feature collapse, enabling robust grasping from a single monocular RGB camera."
    },
    {
      media: "sparseEstVid",
      type: "video",
      title: "NoContactNoWorries: Vision-Based Contact Estimation",
      subtitle: "Temporal Causal Transformer Pseudo-Tactile Perception",
      description: "Eliminates fragile hardware tactile sensors by inferring contact directly from ego-centric vision and joint states, bridging the sim-to-real gap in contact-rich in-hand reorientation."
    },
    {
      media: "maniwhereVid",
      type: "video",
      title: "Maniwhere: Sim2Real View-Invariant Manipulation",
      subtitle: "System Identification & ADR Under Hardware Torque Constraints",
      description: "MuJoCo simulation environments calibrated to actual motor continuous current thresholds. Automatic Domain Randomization (ADR) bridges the reality gap on low-cost LEAP hands."
    },
    {
      media: "dextrahVid",
      type: "video",
      title: "DextrAH-RGB: Safe, Reactive Sim2Real via Geometric Fabrics",
      subtitle: "Collision-Free 5D PCA Manifold Motion Planning",
      description: "Integrates Geometric Fabrics with DAgger visuomotor policies on a 7-DoF xArm7 and 16-DoF LEAP Hand, mathematically guaranteeing smooth, collision-free real-time tracking."
    },
    {
      media: "robocon2026Vid",
      type: "video",
      title: "DD Robocon 2026: Step-Climbing Autonomous Robot",
      subtitle: "All India Rank 2 (AIR 2) | Dynamic Route & Payload Selection",
      description: "Autonomous obstacle negotiation with mecanum omnidirectional drives and step-climbing actuators. Decision-making routines running on STM32 with closed-loop odometry."
    },
    {
      media: "robocon2025Vid",
      type: "video",
      title: "DD Robocon 2025: Autonomous Dunk Robot",
      subtitle: "The Only Team to Dunk | LiDAR Auto-Aim & ODrive Actuation",
      description: "LiDAR AMCL-based automated aiming system in ROS 2 computing optimal parabolic ball trajectory and high-torque jumping mechanism for tournament dunking."
    },
    {
      media: "robocon2024Vid",
      type: "video",
      title: "DD Robocon 2024: Ball Sorting & Storage Robot",
      subtitle: "All India Rank 3 (AIR 3) | Full Autonomous Pipeline",
      description: "Holonomic drive with YOLOv8 ball classification and ROS 2 Nav2 behavior tree execution. Mini PC high-level planning paired with STM32 low-level motor actuation."
    },
    {
      media: "robocon2023Vid",
      type: "video",
      title: "DD Robocon 2023: Pole-Casting & Ring-Scoring Robot",
      subtitle: "All India Rank 2 (AIR 2) | Deterministic CAN 2.0B & Power Electronics",
      description: "Engineered multi-node CAN bus network, custom PCB power distribution, and pneumatic release triggers for high-speed tournament ring tossing."
    }
  ],

  // 4. ACHIEVEMENTS & OTHER PROJECTS (Intact)
  achievementsGrid: [
    {
      id: 0,
      title: "IndiaSkills Autonomous Mobile Robotics West Regionals",
      subtitle: "Gold Medallist hosted by NSDC | Vision Target Acquisition Arena",
      imageSrc: "indiaSkillsImg",
      projectLink: null,
      type: "GOLD MEDAL"
    },
    {
      id: 1,
      title: "FPL AI-Powered Squad Optimizer",
      subtitle: "XGBoost, Gemini NLP Analysis & PuLP Integer Linear Programming",
      imageSrc: "fplProjectImg",
      projectLink: null,
      type: "AI / ML"
    },
    {
      id: 2,
      title: "DD Robocon National Podium Finishes",
      subtitle: "AIR 2 (2023, 2026) | AIR 3 (2024) | Dunk Robot (2025)",
      imageSrc: "robocon24Img",
      projectLink: null,
      type: "PODIUM"
    },
    {
      id: 3,
      title: "Multimodal Receptionist Robot System [Patent]",
      subtitle: "ROS 2 LiDAR SLAM, IMU Fusion, Face ID & LLM Dialogue System",
      imageSrc: "patentImg",
      projectLink: null,
      type: "PATENT"
    },
    {
      id: 4,
      title: "eYantra Agricultural Vacuum Harvester",
      subtitle: "Vigyan Ashram Field Research & Autonomous Prototype",
      imageSrc: "adrTrainVideo",
      projectLink: null,
      type: "EYANTRA"
    }
  ],

  // 5. WORK & RESEARCH EXPERIENCE (Intact)
  projects: [
    {
      title: "RRC, IIIT Hyderabad",
      position: "Research Intern — IIIT Hyderabad",
      para: "Sim-to-Real transfer, DAgger teacher-student distillation, and view-invariant representation learning on xArm7 and 16-DoF Leap Hand.",
      imageSrc: rrcLogo,
      url: "https://robotics.iiit.ac.in/",
      date: "01/2026 - Present",
      description: [
        "Adapted NVIDIA DextrAH-RGB and Maniwhere visuomotor policies for 7-DoF xArm7 paired with a 16-DoF Leap Hand in simulation and real-world setups",
        "Implemented DAgger policy distillation mapping oracle states to a reduced 5D PCA action space via Geometric Fabrics for collision-free dexterous manipulation",
        "Engineered Isaac Lab simulation pipelines, tuning Automatic Domain Randomization (ADR) and optimizing URDF/USD assets for hardware torque limits"
      ],
      workImg: isaacQuadrupedVideo,
    },
    {
      title: "MIT-TECHTEAM, MIT-WPU",
      position: "Embedded Robotics Engineer — MIT-WPU",
      para: "Specialized in complete robotic systems: firmware debugging, sensor interfacing, and multi-layer PCB design.",
      imageSrc: mttLogo,
      url: "https://mitwpu.edu.in/",
      date: "09/2022 - 07/2026",
      description: [
        "Specialized in complete robotic systems including debugging, embedded software development, CAN/SPI/I2C/UART sensor interfacing, and PCB designing",
        "Managed and implemented Agile methodologies across multidisciplinary student robotics teams",
        "Mentored recruits in embedded systems, lab safety, motor drive architectures, and PCB layout practices"
      ],
      workImg: mttRobotVideo,
    },
    {
      title: "OLEE SPACE, PUNE",
      position: "Robotics Intern — OLEE SPACE",
      para: "Contributed to robotics software and hardware setups for building an autonomous all-terrain vehicle.",
      imageSrc: oleeSpaceLogo,
      url: "https://oleespace.com/",
      date: "11/2025 - 12/2025",
      description: [
        "Contributed to initial software and hardware architecture setups for building an autonomous all-terrain vehicle",
        "Configured motor controller communication buses and sensor integration for outdoor mobility testing"
      ],
      workImg: oleeSpaceVideo,
    }
  ],

  // 6. TECHNICAL SKILLS (Robotic rover icon for Field Robotics)
  skills: [
    { img: isaacsIcon, title: "Isaac Lab", para: "NVIDIA Isaac Lab, Isaac Sim, Sim-to-Real, PPO, DAgger" },
    { img: rosIcon, title: "ROS 2", para: "ROS 2, Gazebo, LiDAR SLAM, Geometric Fabrics" },
    { img: openCVIcon, title: "PyTorch", para: "PyTorch, View Invariance, ResNet, LSTMs, Contrastive Learning" },
    { img: RPIIcon, title: "Embedded", para: "STM32, TM4C, AVR MCUs, CAN, SPI, I2C, UART, PWM" },
    { img: SolidworksIcon, title: "Hardware", para: "Altium Designer, EagleCAD, Motor Drives, PCB Design" },
    { img: clangIcon, title: "C / C++", para: "C, C++, Embedded Firmware, Real-Time Linux" },
    { img: codeIcon, title: "Python & Tools", para: "Python, Git, PuLP, XGBoost, Linux Kernel" },
    { img: roverIcon, title: "Field Robotics", para: "Autonomous Ground Vehicles, Hardware Debugging" }
  ],

  contactSubHeading: "Let's build intelligent robotic systems together!",

  social: [
    { img: githubIcon, url: "https://github.com/omgunjal2727" },
    { img: linkedinIcon, url: "https://www.linkedin.com/in/omgunjal27/" }
  ]
};

export default siteData;
