import { useEffect, useState } from "react";
import GeoMap from "./GeoMap";

export default function Global() {
  const [points, setPoints] = useState([]);

  useEffect(() => {
    fetch("/api/global").then(r => r.json()).then(setPoints);
  }, []);

  return (
    <div>
      <h1>Global Internet Speed Map</h1>
      <GeoMap data={points} />
    </div>
  );
}