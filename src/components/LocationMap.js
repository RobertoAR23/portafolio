"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";
const zocalo = { lat: 19.4326, lng: -99.1332 };

export default function LocationMap({ labels }) {
  const profileMarker = useRef(null);
  const googleCanvas = useRef(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [mapStatus, setMapStatus] = useState("loading");
  const [scriptFailed, setScriptFailed] = useState(false);
  const [colorScheme, setColorScheme] = useState(null);
  const mapReady = mapStatus === "ready";
  const mapLoading = Boolean(apiKey) && !scriptFailed && mapStatus === "loading";

  useEffect(() => {
    const root = document.documentElement;
    let previousScheme;
    const syncTheme = () => {
      const scheme = root.classList.contains("dark") ? "DARK" : "LIGHT";
      if (scheme === previousScheme) return;
      previousScheme = scheme;
      setMapStatus("loading");
      setColorScheme(scheme);
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    const frame = requestAnimationFrame(syncTheme);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!colorScheme || !mapLoading) return;
    const timeout = setTimeout(() => setMapStatus("fallback"), 8000);
    return () => clearTimeout(timeout);
  }, [colorScheme, mapLoading]);

  useEffect(() => {
    if (!scriptReady || !colorScheme) return;
    const container = googleCanvas.current;
    const fallback = profileMarker.current;
    let cancelled = false;
    let tilesListener;
    let marker;

    async function showMap() {
      const maps = window.google?.maps;
      if (!maps?.importLibrary) return;
      const [{ Map }, { AdvancedMarkerElement }] = await Promise.all([
        maps.importLibrary("maps"),
        maps.importLibrary("marker"),
      ]);
      if (cancelled) return;

      const map = new Map(container, {
        mapId,
        colorScheme,
        center: { lat: 20.6, lng: -98.3 },
        zoom: 5.2,
        isFractionalZoomEnabled: true,
        disableDefaultUI: true,
        gestureHandling: "none",
        keyboardShortcuts: false,
        clickableIcons: false,
      });

      const content = fallback.cloneNode(true);
      content.removeAttribute("style");
      content.classList.add("location-map__google-marker");
      marker = new AdvancedMarkerElement({
        map,
        position: zocalo,
        title: labels.location,
      });
      marker.append(content);

      tilesListener = map.addListener("tilesloaded", () => setMapStatus("ready"));
    }

    showMap().catch(() => {
      if (!cancelled) setMapStatus("fallback");
    });

    return () => {
      cancelled = true;
      tilesListener?.remove();
      if (marker) marker.map = null;
      container.replaceChildren();
    };
  }, [scriptReady, colorScheme, labels.location]);

  return (
    <figure className="hero-panel location-map">
      <div className={mapLoading ? "location-map__canvas is-loading" : "location-map__canvas"} aria-hidden="true">
        {mapLoading && <div className="location-map__skeleton" />}
        <span
          ref={profileMarker}
          className="location-map__marker"
          style={{ left: "59.64%", top: "77.26%", visibility: mapReady || mapLoading ? "hidden" : undefined }}
        >
          <LocationOnOutlinedIcon fontSize="inherit" />
        </span>
        {apiKey && <div key={colorScheme} ref={googleCanvas} className={"location-map__google" + (mapReady ? " is-ready" : "")} />}
      </div>
      <figcaption className="location-map__caption">
        <span><LocationOnOutlinedIcon fontSize="inherit" />{labels.location}</span>
        {!mapReady && !mapLoading && (
          <small className="location-map__credit">
            <a href="https://www.geoboundaries.org/api/current/gbOpen/MEX/ADM1/">INEGI / geoBoundaries</a>
            {" · "}<a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY 3.0 IGO</a>
          </small>
        )}
      </figcaption>
      {apiKey && (
        <Script
          id="portfolio-google-maps"
          src={"https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(apiKey) + "&v=weekly"}
          onReady={() => setScriptReady(true)}
          onError={() => setScriptFailed(true)}
        />
      )}
    </figure>
  );
}

