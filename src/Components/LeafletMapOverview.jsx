import React from "react";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
const API_MAP_KEY = API_KEY=cb1_5s6l_1_a489fe897807b1bce1b50920
export default function LeafletMapOverview({ position }) {
  return (
    <MapContainer
      className="h-full rounded-lg"
      center={position}
      zoom={13}
      scrollWheelZoom={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=API_MAP_KEY"
        attribution="&copy; OpenStreetMap contributors &copy; CARTO"
      />
      <Marker position={position}>
        <Popup>
          A pretty CSS3 popup. <br /> Easily customizable.
        </Popup>
      </Marker>
    </MapContainer>
  );
}
