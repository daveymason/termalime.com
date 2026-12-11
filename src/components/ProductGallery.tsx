import React, { useEffect, useRef, useState } from "react";
import { Eye, Maximize2, X } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  imgSrc: string;
  tag: string;
  description: string;
}

export const ProductGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedImage) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  const galleryItems: GalleryItem[] = [
    {
      id: "control-room",
      title: "Control Room: Termalime Settings",
      subtitle: "Terminal Customization, MCP Servers, Ollama Gateway & Preflight",
      imgSrc: "/assets/screenshot-settings.png",
      tag: "SYSTEM CONFIG",
      description:
        "Configure monospace typography, cursor style, copy-on-select, and scrollback depth; manage stdio MCP servers with 1-click presets, Tool Explorer, and live stderr diagnostics; test custom Ollama host endpoints; and fine-tune Preflight safety.",
    },
    {
      id: "splash",
      title: "The Ambient Neon Splash Screen",
      subtitle: "Brewing Terminals & Models",
      imgSrc: "/assets/screenshot-splash.png",
      tag: "STARTUP HYDRATION",
      description:
        "Upon launch, Termalime initializes the underlying Tauri Rust PTY registry, checks local model daemon connectivity, starts configured MCP servers, and mounts session threads before fading seamlessly into the primary cockpit.",
    },
  ];

  return (
    <section id="gallery" className="section" style={{ paddingTop: "2rem", paddingBottom: "5rem" }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill" style={{ marginBottom: "1rem" }}>
            <Eye size={14} />
            <span>APP SHOWCASE</span>
          </div>
          <h2>
            Built for Focused <span className="text-lime-gradient">Developer Workflows</span>
          </h2>
          <p>
            A closer look at Termalime's interface — from granular controls and model selection in the Control Room to rapid session startup.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid-2" style={{ gap: "2.5rem", maxWidth: "960px", margin: "0 auto" }}>
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="screenshot-hardware-frame"
              style={{
                display: "flex",
                flexDirection: "column",
                background: "#030805",
                borderColor: "rgba(52, 211, 153, 0.2)",
              }}
            >
              {/* Titlebar */}
              <div className="screenshot-titlebar">
                <div className="window-dots">
                  <span className="window-dot window-dot--close" />
                  <span className="window-dot window-dot--min" />
                  <span className="window-dot window-dot--max" />
                </div>
                <span className="screenshot-title">{item.title}</span>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "var(--lime-bright)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    background: "rgba(52, 211, 153, 0.1)",
                  }}
                >
                  {item.tag}
                </span>
              </div>

              {/* Image Preview with Hover Overlay */}
              <button
                type="button"
                className="gallery-preview-btn"
                aria-label={`Expand ${item.title}`}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "260px",
                    objectFit: "contain",
                    display: "block",
                    padding: "1rem",
                    transition: "transform 0.3s ease",
                  }}
                />
                <span className="gallery-preview-overlay" aria-hidden="true">
                  <Maximize2 size={18} style={{ color: "var(--lime-bright)" }} />
                  <span>Click to Expand</span>
                </span>
              </button>

              {/* Details & Copywriting */}
              <div style={{ padding: "1.4rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h3 style={{ fontSize: "1.2rem", margin: "0 0 0.5rem", color: "#fff" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: "1.6", margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Native Accessible Lightbox Dialog */}
        <dialog
          ref={dialogRef}
          className="lightbox-dialog"
          aria-labelledby="lightbox-title"
          onClose={() => setSelectedImage(null)}
          onClick={(e) => {
            if (e.target === dialogRef.current) {
              setSelectedImage(null);
            }
          }}
        >
          {selectedImage && (
            <div className="lightbox-card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.85rem 1.25rem",
                  background: "#060f09",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <div>
                  <h4 id="lightbox-title" style={{ margin: 0, fontSize: "1.1rem", color: "#fff" }}>
                    {selectedImage.title}
                  </h4>
                  <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    {selectedImage.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setSelectedImage(null)}
                  style={{
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "none",
                    color: "#fff",
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div style={{ padding: "1.5rem", background: "#010302", textAlign: "center" }}>
                <img
                  src={selectedImage.imgSrc}
                  alt={selectedImage.title}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "70vh",
                    objectFit: "contain",
                    borderRadius: "8px",
                    border: "1px solid rgba(52, 211, 153, 0.2)",
                  }}
                />
              </div>

              <div style={{ padding: "1.2rem 1.5rem", background: "#040c07" }}>
                <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                  {selectedImage.description}
                </p>
              </div>
            </div>
          )}
        </dialog>

      </div>
    </section>
  );
};
