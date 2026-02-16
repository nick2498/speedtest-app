import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("/api/stats").then(res => setData(res.data));
  }, []);

  const chart = {
    labels: data.map(d => d.date),
    datasets: [
      {
        label: "Download Mbps",
        data: data.map(d => d.avgDownload)
      }
    ]
  };

  return (
    <div>
      <h2>Speed Analytics</h2>
      <Line data={chart} />
    </div>
  );
}