"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
    MapContainer,
    TileLayer,
    Polyline,
    Popup,
    useMap,
    CircleMarker,
} from "react-leaflet";
import type { LatLngTuple } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Marketing brand: charcoal route, orange current position.
const ROUTE_COLOR = "#26231f";
const CURRENT_COLOR = "#ff5a00";

/* ------------------------------- Types ------------------------------- */
export type LocationPoint = {
    latitude: number;
    longitude: number;
    timestamp: string | Date;
    _id?: string;
    visible?: boolean;   // default: true (unless explicitly false)
    sendEmail?: boolean;
    sentEmail?: boolean;
};

type TrackingMapProps = {
    routes: LocationPoint[];
    center?: { lat: number; lng: number };
    showPolyline?: boolean;
    height?: number;            // px
    rounded?: boolean;
    tileUrl?: string;           // override tile provider if desired
    tileAttribution?: string;   // override attribution if desired
    showTiles?: boolean;        // allow turning tiles off entirely
};

/* ---------------------- FitBounds helper ---------------------- */
function FitBounds({
    coords,
    fallbackCenter,
}: {
    coords: LatLngTuple[];
    fallbackCenter: LatLngTuple;
}) {
    const map = useMap();

    useEffect(() => {
        if (!coords.length) {
            map.setView(fallbackCenter, 2);
            return;
        }
        if (coords.length === 1) {
            map.setView(coords[0], 11);
            return;
        }
        const bounds = L.latLngBounds(coords);
        map.fitBounds(bounds, { padding: [56, 56] });
    }, [coords, fallbackCenter, map]);

    return null;
}

/* --------------------------- Component --------------------------- */
const TrackingMap: React.FC<TrackingMapProps> = ({
    routes,
    center,
    showPolyline = true,
    height = 380,
    rounded = true,
    showTiles = true,
    tileUrl = "https://{s}.tile.openstreetmap.de/{z}/{x}/{y}.png",
    tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}) => {
    const [isClient, setIsClient] = useState(false);
    const [tileFailed, setTileFailed] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Keep only numeric, visible points
    const points = useMemo(
        () =>
            (routes || [])
                .filter((r) => r && Number.isFinite(+r.latitude) && Number.isFinite(+r.longitude))
                .filter((r) => r.visible !== false),
        [routes]
    );

    const coords: LatLngTuple[] = useMemo(
        () =>
            points.map(
                (p) => [Number(p.latitude), Number(p.longitude)] as LatLngTuple
            ),
        [points]
    );

    const fallbackCenter: LatLngTuple = useMemo(() => {
        if (center) return [center.lat, center.lng] as LatLngTuple;
        if (coords.length) return coords[coords.length - 1];
        return [0, 0];
    }, [center, coords]);

    const frameClass = `relative w-full overflow-hidden bg-neutral-100 ${rounded ? "rounded-xl border border-neutral-200" : ""}`;

    if (!isClient) {
        return (
            <div className={`${frameClass} flex items-center justify-center`} style={{ height }}>
                <div className="flex items-center gap-3 text-sm text-neutral-500">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-navy" />
                    Loading map…
                </div>
            </div>
        );
    }

    if (!points.length) {
        return (
            <div className={`${frameClass} flex items-center justify-center`} style={{ height }}>
                <div className="px-6 text-center">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-400 ring-1 ring-neutral-200">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <p className="text-sm font-medium text-neutral-900">No location data yet</p>
                    <p className="mt-1 text-sm text-neutral-500">Route points will appear here as scans come in.</p>
                </div>
            </div>
        );
    }

    const lastIdx = points.length - 1;

    return (
        <div
            // Desaturated basemap keeps the brand-coloured route as the focal point.
            className={`${frameClass} [&_.leaflet-tile-pane]:grayscale [&_.leaflet-tile-pane]:opacity-80`}
            style={{ height }}
        >
            <MapContainer
                center={fallbackCenter}
                zoom={5}
                style={{ height: "100%", width: "100%", zIndex: 10 }}
                scrollWheelZoom={false}
                zoomControl={true}
                attributionControl={true}
            >
                {/* Tiles (optional) */}
                {showTiles && (
                    <TileLayer
                        url={tileUrl}
                        attribution={tileAttribution}
                        eventHandlers={{
                            tileerror: () => setTileFailed(true),
                            load: () => setTileFailed(false),
                        }}
                    />
                )}

                {/* Auto-fit to the route */}
                <FitBounds coords={coords} fallbackCenter={fallbackCenter} />

                {/* Route line */}
                {showPolyline && coords.length >= 2 && (
                    <Polyline
                        positions={coords}
                        pathOptions={{
                            color: ROUTE_COLOR,
                            weight: 3,
                            opacity: 0.9,
                            lineJoin: "round",
                            lineCap: "round",
                        }}
                    />
                )}

                {/* Vector markers (no external images, always visible) */}
                {points.map((p, idx) => {
                    const isFirst = idx === 0;
                    const isCurrent = idx === lastIdx;
                    const dt = new Date(p.timestamp);
                    const notified = p.sendEmail ?? p.sentEmail ?? false;

                    return (
                        <React.Fragment key={p._id || `${p.latitude}-${p.longitude}-${idx}`}>
                            {/* Halo for current location */}
                            {isCurrent && (
                                <CircleMarker
                                    center={[Number(p.latitude), Number(p.longitude)] as LatLngTuple}
                                    radius={16}
                                    pathOptions={{
                                        color: CURRENT_COLOR,
                                        fillColor: CURRENT_COLOR,
                                        fillOpacity: 0.25,
                                        weight: 0,
                                    }}
                                />
                            )}
                            <CircleMarker
                                center={[Number(p.latitude), Number(p.longitude)] as LatLngTuple}
                                radius={isCurrent ? 8 : isFirst ? 6 : 4}
                                pathOptions={{
                                    color: "#ffffff",
                                    fillColor: isCurrent ? CURRENT_COLOR : ROUTE_COLOR,
                                    fillOpacity: 1,
                                    weight: 2,
                                }}
                            >
                                <Popup>
                                    <div className="min-w-[200px] text-sm">
                                        <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                                            {isCurrent ? "Current location" : isFirst ? "Origin" : `Stop ${idx + 1}`}
                                        </p>
                                        <p className="mt-1 font-semibold text-neutral-900">
                                            {isNaN(dt.getTime()) ? "N/A" : dt.toLocaleString()}
                                        </p>
                                        <p className="mt-1 font-mono text-[11px] text-neutral-500">
                                            {Number(p.latitude).toFixed(4)}, {Number(p.longitude).toFixed(4)}
                                        </p>
                                        {notified && (
                                            <p className="mt-2 text-xs font-medium text-emerald-700">✓ Customer notified</p>
                                        )}
                                    </div>
                                </Popup>
                            </CircleMarker>
                        </React.Fragment>
                    );
                })}
            </MapContainer>
        </div>
    );
};

export default TrackingMap;
