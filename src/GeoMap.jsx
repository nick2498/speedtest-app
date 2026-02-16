import { MapContainer, TileLayer, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function GeoMap({ data }) {
  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: 420 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {data.map((p, i) => (
        <CircleMarker key={i} center={[p.lat, p.lng]} radius={6} />
      ))}
    </MapContainer>
  );
}