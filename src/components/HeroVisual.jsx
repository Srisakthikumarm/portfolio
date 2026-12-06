import React, { useState, useRef } from "react";
import "../styles/HeroVisual.css";
import DesignServicesRoundedIcon from "@mui/icons-material/DesignServicesRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

const heroProjects = [
  {
    id: "namma-vazhi",
    name: "Namma Vazhi - Tamil Nadu Bus Discovery",
    tag: "Transit Intelligence & Product Design",
    metric: "38 Districts • 45,403 Stops",
    secondaryMetric: "Behance & Live Website",
    badge: "NAMMA VAZHI",
    image: "/assets/namma_vazhi.jpg",
    behanceLink: "https://www.behance.net/gallery/259540265/Namma-Vazhi",
    liveLink: "https://namma-vazhi.vercel.app/",
    layers: ["5 km Near Me Search", "2-Leg Transfer Routing", "1-Click Admin Portal", "Behance Case Study & Live App"],
    colors: [
      { hex: "#2563EB", label: "TRANSIT BLUE", textLight: true },
      { hex: "#10B981", label: "LEAVE MINT", textLight: true },
      { hex: "#F8FAFC", label: "SKY CANVAS", textLight: false },
      { hex: "#0F172A", label: "DEEP INK", textLight: true },
    ],
    contrast: "17.4:1 AAA Contrast Ratio (Mobile-First Pass)",
    fontHeader: "Plus Jakarta Sans",
    fontBody: "Inter",
  },
  {
    id: "client-flow",
    name: "ClientFlow - Client Acquisition Portal",
    tag: "UX/UI Case Study & Strategy",
    metric: "Approvals: 5+ Steps -> 3",
    secondaryMetric: "Behance Featured Study",
    badge: "CLIENT FLOW",
    image: "/assets/client_flow.png",
    behanceLink: "https://www.behance.net/gallery/258610217/Client-Flow",
    layers: ["20 Agency User Survey", "Enquiry Inbox Flow", "Mobile-First Sign-Off", "Behance Case Study"],
    colors: [
      { hex: "#06281A", label: "FOREST DARK", textLight: true },
      { hex: "#84EE38", label: "ELECTRIC LIME", textLight: false },
      { hex: "#F7FAF5", label: "SOFT CREAM", textLight: false },
      { hex: "#14532D", label: "PINE GREEN", textLight: true },
    ],
    contrast: "16.9:1 AAA Contrast Ratio (Dashboard Pass)",
    fontHeader: "Plus Jakarta Sans",
    fontBody: "Inter",
  },
];

const HeroVisual = () => {
  const [studioMode, setStudioMode] = useState("canvas"); // "canvas" or "lab"
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const currentProject = heroProjects[activeProjectIdx];
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    containerRef.current.style.setProperty("--cursor-x", `${x}%`);
    containerRef.current.style.setProperty("--cursor-y", `${y}%`);
    containerRef.current.style.setProperty("--cursor-opacity", "1");
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty("--cursor-opacity", "0");
  };

  return (
    <div className="hero-studio-window">
      {/* Studio Window Top Header */}
      <div className="studio-topbar">
        <div className="window-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="studio-title-badge">
          <span className="retro-icon-frame coral" style={{ width: 18, height: 18, fontSize: 8, marginRight: 4 }}>
            <DesignServicesRoundedIcon style={{ fontSize: 11, color: "#FFFFFF" }} />
          </span>
          <span>SRI_SAKTHI_DESIGN_STUDIO.EXE</span>
        </div>
        <div className="studio-mode-switcher">
          <button
            className={studioMode === "canvas" ? "omori-btn-black" : "omori-btn-white"}
            onClick={() => setStudioMode("canvas")}
          >
            <span className="retro-icon-frame purple">
              <AutoAwesomeRoundedIcon style={{ fontSize: 13, color: "#FFFFFF" }} />
            </span>
            <span>CASE STUDY CANVAS</span>
          </button>
          <button
            className={studioMode === "lab" ? "omori-btn-black" : "omori-btn-white"}
            onClick={() => setStudioMode("lab")}
          >
            <span className="retro-icon-frame emerald">
              <PaletteRoundedIcon style={{ fontSize: 13, color: "#FFFFFF" }} />
            </span>
            <span>DESIGN SYSTEM LAB</span>
          </button>
        </div>
      </div>

      {/* Mode A: Case Study Canvas */}
      {studioMode === "canvas" && (
        <div className="studio-canvas-layout">
          {/* Project Selector Bar */}
          <div className="studio-project-bar">
            {heroProjects.map((p, idx) => (
              <button
                key={p.id}
                className={`project-tab-btn ${activeProjectIdx === idx ? "active" : ""}`}
                onClick={() => setActiveProjectIdx(idx)}
              >
                {p.badge}
              </button>
            ))}
          </div>

          {/* Canvas Main Area */}
          <div
            ref={containerRef}
            className="studio-stage-area"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="stage-card-frame">
              <h3 className="stage-title">{currentProject.name}</h3>

              {/* High-res Image Screen */}
              <div className="stage-screen-box" style={{ position: "relative" }}>
                <img src={currentProject.image} alt={currentProject.name} style={{ display: 'block', width: '100%' }} />
                
                {/* Click Overlays (Live / Medium on Left, Behance on Right or Full) */}
                {(currentProject.liveLink || currentProject.mediumLink || currentProject.behanceLink) && (
                  <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", zIndex: 10 }}>
                    {currentProject.liveLink ? (
                      <a
                        href={currentProject.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ flex: 1, cursor: "pointer" }}
                        title="Visit Live Website"
                        onClick={(e) => e.stopPropagation()}
                      ></a>
                    ) : currentProject.mediumLink ? (
                      <a
                        href={currentProject.mediumLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ flex: 1, cursor: "pointer" }}
                        title="View Case Study on Medium"
                        onClick={(e) => e.stopPropagation()}
                      ></a>
                    ) : null}

                    {currentProject.behanceLink ? (
                      <a
                        href={currentProject.behanceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ flex: 1, cursor: "pointer" }}
                        title="View Case Study on Behance"
                        onClick={(e) => e.stopPropagation()}
                      ></a>
                    ) : null}
                  </div>
                )}
              </div>

              {/* Project Info Footer */}
              <div className="stage-header-row" style={{ marginTop: '4px' }}>
                <span className="stage-tag">{currentProject.tag}</span>
                <span className="stage-metric">
                  <span className="retro-icon-frame emerald" style={{ width: 18, height: 18, fontSize: 8, marginRight: 6 }}>
                    <CheckCircleRoundedIcon style={{ fontSize: 11, color: "#FFFFFF" }} />
                  </span>
                  {currentProject.metric}
                </span>
              </div>
            </div>

            {/* Dynamic Figma Live Cursor Follower (Tag Only) */}
            <div
              className="figma-live-cursor"
              style={{
                left: "var(--cursor-x, 50%)",
                top: "var(--cursor-y, 50%)",
                opacity: "var(--cursor-opacity, 0)",
                transition: "opacity 0.2s ease",
                pointerEvents: "none",
              }}
            >
              <span className="live-cursor-tag">
                Sri Sakthi (UI/UX Designer)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Mode B: Design System Lab */}
      {studioMode === "lab" && (
        <div className="studio-lab-layout">
          {/* Project Selector for Design System Lab */}
          <div className="studio-project-bar" style={{ marginBottom: 18, borderBottom: "2px solid #000000" }}>
            {heroProjects.map((p, idx) => (
              <button
                key={p.id}
                className={`project-tab-btn ${activeProjectIdx === idx ? "active" : ""}`}
                onClick={() => setActiveProjectIdx(idx)}
              >
                {p.badge}
              </button>
            ))}
          </div>

          <div className="lab-grid">
            {/* Swatches Column */}
            <div className="lab-card">
              <div className="lab-card-title">
                COLOR TOKENS & CONTRAST — {currentProject.badge}
              </div>
              <div className="swatch-grid">
                {currentProject.colors.map((c, cIdx) => (
                  <div
                    key={cIdx}
                    className="swatch-box"
                    style={{
                      background: c.hex,
                      color: c.textLight ? "#FFFFFF" : "#000000",
                      border: "1.5px solid #000000",
                    }}
                  >
                    <span>{c.hex}</span>
                    <small>{c.label}</small>
                  </div>
                ))}
              </div>
              <div className="contrast-badge">
                <span>WCAG 2.1 AA: {currentProject.contrast}</span>
              </div>
            </div>

            {/* Component State Matrix Column */}
            <div className="lab-card">
              <div className="lab-card-title">COMPONENT STATE MATRIX</div>
              <div className="states-column">
                <div className="state-item">
                  <span className="state-label">PRIMARY ACTION:</span>
                  <div
                    className="mock-btn default"
                    style={{
                      background: currentProject.colors[0].hex,
                      color: currentProject.colors[0].textLight ? "#FFFFFF" : "#000000",
                    }}
                  >
                    EXPLORE CASE STUDY
                  </div>
                </div>
                <div className="state-item">
                  <span className="state-label">ACCENT BADGE:</span>
                  <div
                    className="mock-btn hover"
                    style={{
                      background: currentProject.colors[1].hex,
                      color: currentProject.colors[1].textLight ? "#FFFFFF" : "#000000",
                    }}
                  >
                    {currentProject.metric} ➔
                  </div>
                </div>
                <div className="state-item">
                  <span className="state-label">SURFACE CARD:</span>
                  <div
                    className="mock-btn active"
                    style={{
                      background: currentProject.colors[2].hex,
                      color: currentProject.colors[2].textLight ? "#FFFFFF" : "#000000",
                    }}
                  >
                    {currentProject.badge} COMPONENT
                  </div>
                </div>
              </div>
            </div>

            {/* Typography Matrix Column */}
            <div className="lab-card">
              <div className="lab-card-title">TYPOGRAPHY HIERARCHY</div>
              <div className="typo-list">
                <div className="typo-item">
                  <span className="typo-name">HEADER SYSTEM</span>
                  <span className="typo-sample pixel" style={{ fontSize: 16 }}>
                    {currentProject.fontHeader}
                  </span>
                </div>
                <div className="typo-item">
                  <span className="typo-name">BODY SYSTEM</span>
                  <span className="typo-sample mono" style={{ fontSize: 16 }}>
                    {currentProject.fontBody}
                  </span>
                </div>
                <div className="typo-item">
                  <span className="typo-name">DESIGN TAG</span>
                  <span className="typo-sample body" style={{ fontSize: 14 }}>
                    {currentProject.tag}
                  </span>
                </div>
              </div>
            </div>

            {/* Layers Stack Column */}
            <div className="lab-card">
              <div className="lab-card-title">PROJECT LAYERS</div>
              <div className="stage-layers-row" style={{ marginTop: 8 }}>
                {currentProject.layers.map((l, lIdx) => (
                  <span key={lIdx} className="layer-chip">
                    ◆ {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroVisual;
