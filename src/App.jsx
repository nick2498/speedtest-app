import { useState } from "react";
import axios from "axios";
import SpeedGauge from "./SpeedGauge";

export default function App() {
  const [download, setDownload] = useState(null);
  const [upload, setUpload] = useState(null);
  const [ping, setPing] = useState(null);
  const [testing, setTesting] = useState(false);

  const startTest = async () => {
    setTesting(true);

    const startPing = performance.now();
    await fetch("/sample.bin");
    const endPing = performance.now();
    const pingVal = Math.round(endPing - startPing);

    const startDownload = performance.now();
    await fetch("/sample.bin");
    const endDownload = performance.now();
    const downloadSpeed = ((1 * 8) / ((endDownload - startDownload) / 1000)).toFixed(2);

    const startUpload = performance.now();
    await fetch("/upload", { method: "POST", body: new Blob(["test"]) });
    const endUpload = performance.now();
    const uploadSpeed = ((1 * 8) / ((endUpload - startUpload) / 1000)).toFixed(2);

    const ispData = await getISP();

    const speed = await multiThreadDownload(server.base + "/download.bin", 6, 5000);

    setDownload(speed.toFixed(2));
    setPing(pingVal);
    setDownload(downloadSpeed);
    setUpload(uploadSpeed);

    await axios.post("/api/result", {
      download: downloadSpeed,
      upload: uploadSpeed,
      ping: pingVal,
      device: navigator.userAgent,
      isp: ispData.isp,
      country: ispData.country,
      city: ispData.city
    });

    setTesting(false);
  };

  return (
    <div className="container">
      <h1>Internet Speed Test</h1>

      
      <button onClick={startTest} disabled={testing}>
        {testing ? "Testing..." : "Start Speed Test"}
      </button>

      <SpeedGauge value={download} />

      {download && (
        <div className="results">
          <div>Download: {download} Mbps</div>
          <div>Upload: {upload} Mbps</div>
          <div>Ping: {ping} ms</div>
        </div>
      )}
    </div>
  );
}