"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import countriesAtlas from "world-atlas/countries-110m.json";

interface WireframeGlobeProps {
  className?: string;
  size?: number;
}

const DEG_TO_RAD = Math.PI / 180;

type Ring = Array<[number, number]>;

function extractRings(): Ring[] {
  const topology = countriesAtlas as unknown as Topology;
  const countriesObj = topology.objects.countries;
  if (!countriesObj) return [];

  const geo = feature(topology, countriesObj);
  const rings: Ring[] = [];

  if (geo.type === "FeatureCollection") {
    for (const feat of geo.features) {
      const geom = feat.geometry;
      if (!geom) continue;
      if (geom.type === "Polygon") {
        for (const ring of geom.coordinates) {
          rings.push(ring as Ring);
        }
      } else if (geom.type === "MultiPolygon") {
        for (const poly of geom.coordinates) {
          for (const ring of poly) {
            rings.push(ring as Ring);
          }
        }
      }
    }
  }
  return rings;
}

function project(
  lonDeg: number,
  latDeg: number,
  rotY: number,
  tiltX: number,
  radius: number,
  cx: number,
  cy: number
): { x: number; y: number; z: number } {
  const lon = lonDeg * DEG_TO_RAD + rotY;
  const lat = latDeg * DEG_TO_RAD;

  const x0 = Math.cos(lat) * Math.sin(lon);
  const y0 = Math.sin(lat);
  const z0 = Math.cos(lat) * Math.cos(lon);

  const cosT = Math.cos(tiltX);
  const sinT = Math.sin(tiltX);
  const y1 = y0 * cosT - z0 * sinT;
  const z1 = y0 * sinT + z0 * cosT;

  return {
    x: cx + x0 * radius,
    y: cy - y1 * radius,
    z: z1,
  };
}

export function WireframeGlobe({
  className = "",
  size = 500,
}: WireframeGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rings = useMemo(() => extractRings(), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.47;
    const tiltX = 18 * DEG_TO_RAD;

    // Initial orientation centered on Middle East / Europe / Africa
    let rotY = -0.65;
    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!reducedMotion) {
        rotY += dt * 0.16;
      }

      ctx.clearRect(0, 0, size, size);

      // Subtle sphere fill
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(240, 242, 240, 0.45)";
      ctx.fill();
      ctx.strokeStyle = "rgba(20, 44, 69, 0.2)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Subtle latitude parallels
      ctx.strokeStyle = "rgba(20, 44, 69, 0.07)";
      ctx.lineWidth = 0.7;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 5) {
          const p = project(lon, lat, rotY, tiltX, radius, cx, cy);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Subtle longitude meridians
      for (let lon = 0; lon < 180; lon += 30) {
        for (const offset of [0, 180]) {
          ctx.beginPath();
          let started = false;
          for (let lat = -90; lat <= 90; lat += 5) {
            const p = project(lon + offset, lat, rotY, tiltX, radius, cx, cy);
            if (p.z > 0) {
              if (!started) {
                ctx.moveTo(p.x, p.y);
                started = true;
              } else {
                ctx.lineTo(p.x, p.y);
              }
            } else {
              started = false;
            }
          }
          ctx.stroke();
        }
      }

      // Natural Earth 110m country & coastline wireframes
      ctx.strokeStyle = "rgba(20, 44, 69, 0.38)";
      ctx.lineWidth = 0.85;
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (const ring of rings) {
        let started = false;
        for (let i = 0; i < ring.length; i++) {
          const [lon, lat] = ring[i];
          const p = project(lon, lat, rotY, tiltX, radius, cx, cy);
          if (p.z > 0.02) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
      }
      ctx.stroke();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [size, rings]);

  return (
    <div
      className={`relative select-none pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{ maxWidth: size }}
        className="block mx-auto w-full aspect-square h-auto"
      />
      {/* Gentle bottom fade into the section background */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--color-paper))",
        }}
      />
    </div>
  );
}
