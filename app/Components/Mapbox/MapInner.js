"use client";

import React, { useEffect } from "react";
// import { MapContainer, TileLayer, useMapEvents, useMap } from "react-leaflet";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useGlobalContext, useGlobalContextUpdate } from "@/app/context/globalContext";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});
function MapFlyTo({ coords }) {
  const map = useMap();

  useEffect(() => {
    if (coords) {
      map.flyTo([coords.lat, coords.lon], 13);
    }
  }, [coords]);

  return null;
}

function MapClickHandler() {
  const { setActiveCityCoords } = useGlobalContextUpdate();

  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      setActiveCityCoords([lat, lng]);
    },
  });

  return null;
}

function MapInner() {
  const { forecast } = useGlobalContext();
  const coords = forecast?.coord;

  if (!coords) return <h1>Loading...</h1>;

  return (
    <MapContainer center={[coords.lat, coords.lon]} zoom={13} style={{ height: "400px", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {/*  marker*/}
      <Marker position={[coords.lat, coords.lon]} />
      <MapFlyTo coords={coords} />
      <MapClickHandler />
    </MapContainer>
  );
}

export default MapInner;
