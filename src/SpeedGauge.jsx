import GaugeComponent from "react-gauge-component";

export default function SpeedGauge({ value }) {
  return (
    <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <GaugeComponent
        value={value || 0}
        maxValue={200}
        arc={{
          subArcs: [
            { limit: 30, color: "#ff4d4f" },
            { limit: 80, color: "#faad14" },
            { limit: 200, color: "#52c41a" }
          ]
        }}
        labels={{ valueLabel: { formatTextValue: v => v + " Mbps" } }}
      />
    </div>
  );
}