"use client";

import dynamic from "next/dynamic";

// load map ONLY on client
const MapInner = dynamic(() => import("./MapInner"), {
  ssr: false,
});

function Mapbox() {
  return <MapInner />;
}

export default Mapbox;
