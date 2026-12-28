"use client";

import React, { useState, useRef } from "react";
import {
  Clock,
  MapPin,
  Plus,
  Minus,
  ExternalLink,
  Navigation,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";
import { appAccentStyle } from "@/components/hub/HubPrimitives";

// Coordinates for Podium AVM, Yenimahalle, Ankara, Turkey
const PODIUM_LAT = 39.9678;
const PODIUM_LNG = 32.7842;
const DEFAULT_ZOOM = 16;

// Convert lat/lng to tile coordinate at specific zoom
function latLngToTile(lat: number, lng: number, zoom: number) {
  const latRad = (lat * Math.PI) / 180;
  const n = Math.pow(2, zoom);
  const x = Math.floor(((lng + 180) / 360) * n);
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  return { x, y };
}

export function StudioLocationMap() {
  const { language } = useLanguage();
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [isSatellite, setIsSatellite] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    startX: number;
    startY: number;
    initPanX: number;
    initPanY: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const tContact = (key: string) => resolveI18n("contact", key, language);
  const hubStr = (key: string) => resolveI18n("hub", key, language);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 1, 18));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 1, 13));

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initPanX: panOffset.x,
      initPanY: panOffset.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.startX;
    const dy = e.clientY - dragStartRef.current.startY;
    setPanOffset({
      x: dragStartRef.current.initPanX + dx,
      y: dragStartRef.current.initPanY + dy,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        initPanX: panOffset.x,
        initPanY: panOffset.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !dragStartRef.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStartRef.current.startX;
    const dy = e.touches[0].clientY - dragStartRef.current.startY;
    setPanOffset({
      x: dragStartRef.current.initPanX + dx,
      y: dragStartRef.current.initPanY + dy,
    });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Calculate center tile coordinates
  const centerTile = latLngToTile(PODIUM_LAT, PODIUM_LNG, zoom);

  // Generate 5x5 tile grid around center
  const tileRange = [-2, -1, 0, 1, 2];
  const maxTile = Math.pow(2, zoom);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${PODIUM_LAT},${PODIUM_LNG}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${PODIUM_LAT},${PODIUM_LNG}`;

  return (
    <div
      className="hub-location-map"
      style={{
        width: "100%",
        maxWidth: 1060,
        margin: "0 auto",
      }}
    >
      {/* Studio Header Label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 16,
          padding: "0 4px",
        }}
      >
        <span
          className="hub-icon-box hub-icon-box-sm"
          style={appAccentStyle("var(--accent-emerald)")}
        >
          <MapPin size={18} aria-hidden="true" />
        </span>
        <div>
          <h2
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: "var(--text-main)",
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            {tContact("map_heading")}
          </h2>
          <p
            style={{
              fontSize: 13,
              color: "var(--text-secondary)",
              margin: "2px 0 0",
            }}
          >
            {tContact("map_address")}
          </p>
        </div>
      </div>

      {/* Map Container Card */}
      <div
        className="hub-panel"
        style={{
          borderRadius: 24,
          overflow: "hidden",
          border: "1px solid var(--border-subtle)",
          background: "var(--bg-card)",
          position: "relative",
        }}
      >
        {/* Top Info Chips Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 12,
            padding: "16px 20px",
            background: "var(--bg-card)",
            borderBottom: "1px solid var(--border-subtle)",
            zIndex: 10,
            position: "relative",
          }}
        >
          {/* Working Hours Chip */}
          <div
            className="hub-info-chip"
            style={appAccentStyle("var(--accent-emerald)")}
          >
            <span
              className="hub-icon-box hub-icon-box-sm"
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
              }}
            >
              <Clock size={16} aria-hidden="true" />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="hub-info-chip-label">
                {tContact("hours_label")}
              </div>
              <div className="hub-info-chip-value">
                {tContact("hours_value")}
              </div>
            </div>
          </div>

          {/* Region & Address Chip */}
          <div
            className="hub-info-chip"
            style={appAccentStyle("var(--accent-emerald)")}
          >
            <span
              className="hub-icon-box hub-icon-box-sm"
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
              }}
            >
              <MapPin size={16} aria-hidden="true" />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="hub-info-chip-label">
                {tContact("region_label")}
              </div>
              <div className="hub-info-chip-value">
                {tContact("region_value")}
              </div>
            </div>
          </div>
        </div>

        {/* Map View Canvas Area */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            position: "relative",
            width: "100%",
            height: 440,
            backgroundColor: isSatellite
              ? "var(--map-satellite-canvas)"
              : "var(--map-canvas)",
            overflow: "hidden",
            cursor: isDragging ? "grabbing" : "grab",
            userSelect: "none",
            touchAction: "pan-y",
          }}
        >
          {/* Dynamic Tiles Grid Container */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(calc(-50% + ${panOffset.x}px), calc(-50% + ${panOffset.y}px))`,
              width: 1280,
              height: 1280,
              display: "grid",
              gridTemplateColumns: "repeat(5, 256px)",
              gridTemplateRows: "repeat(5, 256px)",
              pointerEvents: "none",
            }}
          >
            {tileRange.map((dy) =>
              tileRange.map((dx) => {
                const tx = (centerTile.x + dx + maxTile) % maxTile;
                const ty = (centerTile.y + dy + maxTile) % maxTile;
                const tileUrl = isSatellite
                  ? `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${ty}/${tx}`
                  : `https://tile.openstreetmap.org/${zoom}/${tx}/${ty}.png`;

                return (
                  <div
                    key={`${zoom}-${tx}-${ty}`}
                    style={{
                      width: 256,
                      height: 256,
                      backgroundImage: `url(${tileUrl})`,
                      backgroundSize: "256px 256px",
                      backgroundRepeat: "no-repeat",
                    }}
                  />
                );
              })
            )}
          </div>

          {/* Glowing Green Circle Radius Overlay around Podium AVM */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(calc(-50% + ${panOffset.x}px), calc(-50% + ${panOffset.y}px))`,
              width: 180,
              height: 180,
              borderRadius: "50%",
              backgroundColor:
                "color-mix(in srgb, var(--accent-emerald) 18%, transparent)",
              border:
                "2px solid color-mix(in srgb, var(--accent-emerald) 60%, transparent)",
              pointerEvents: "none",
              boxShadow:
                "0 0 30px color-mix(in srgb, var(--accent-emerald) 25%, transparent)",
            }}
          />

          {/* Central Location Pin Marker */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(calc(-50% + ${panOffset.x}px), calc(-100% + ${panOffset.y}px))`,
              pointerEvents: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 5,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50% 50% 50% 0",
                transform: "rotate(-45deg)",
                background:
                  "linear-gradient(135deg, var(--accent-emerald) 0%, color-mix(in srgb, var(--accent-emerald) 55%, var(--primary)) 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 16px rgba(0, 0, 0, 0.35)",
                border: "2px solid #ffffff",
              }}
            >
              <div
                style={{
                  transform: "rotate(45deg)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MapPin size={18} fill="#ffffff" aria-hidden="true" />
              </div>
            </div>
            {/* Marker Shadow */}
            <div
              style={{
                width: 12,
                height: 4,
                borderRadius: "50%",
                background: "rgba(0, 0, 0, 0.3)",
                marginTop: 2,
              }}
            />
          </div>

          {/* Left Zoom Controls (+ / -) */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              display: "flex",
              flexDirection: "column",
              borderRadius: 10,
              overflow: "hidden",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.15)",
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-card)",
              zIndex: 10,
            }}
          >
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label={hubStr("map_zoom_in")}
              title={hubStr("map_zoom_in")}
              className="hub-map-btn"
              style={{ borderBottom: "1px solid var(--border-subtle)" }}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label={hubStr("map_zoom_out")}
              title={hubStr("map_zoom_out")}
              className="hub-map-btn"
            >
              <Minus size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Right Satellite / Map Toggle Button */}
          <div
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              zIndex: 10,
            }}
          >
            <button
              type="button"
              onClick={() => setIsSatellite(!isSatellite)}
              aria-pressed={isSatellite}
              className="hub-map-toggle"
            >
              <span>
                {isSatellite ? tContact("map_btn") : tContact("satellite_btn")}
              </span>
            </button>
          </div>

          {/* Bottom Right Map Attribution */}
          <div
            style={{
              position: "absolute",
              bottom: 4,
              right: 8,
              fontSize: 10,
              color: isSatellite
                ? "rgba(255, 255, 255, 0.75)"
                : "var(--text-secondary)",
              background: isSatellite
                ? "rgba(0, 0, 0, 0.55)"
                : "var(--bg-card)",
              padding: "2px 8px",
              borderRadius: 4,
              pointerEvents: "none",
              zIndex: 10,
            }}
          >
            Leaflet | © OpenStreetMap contributors
          </div>
        </div>

        {/* Action Link Footer under Map */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            flexWrap: "wrap",
            gap: 12,
            padding: "14px 20px",
            background: "var(--bg-card)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hub-map-link"
          >
            <span>{tContact("open_maps")}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hub-map-link hub-map-link-primary"
          >
            <Navigation size={13} aria-hidden="true" />
            <span>{tContact("directions")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
