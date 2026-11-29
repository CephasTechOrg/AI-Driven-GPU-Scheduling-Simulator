export default function Legend() {
  return (
    <div className="legend" aria-label="Legend">
      <span className="legend-item">
        <span className="swatch job-training" aria-hidden /> Running job
      </span>
      <span className="legend-item">
        <span className="swatch swatch-idle" aria-hidden /> Idle
      </span>
      <span className="legend-item">
        <span className="swatch swatch-stranded" aria-hidden /> Idle while jobs wait
      </span>
      <span className="legend-note">
        Block width = share of the GPU · thin bar = memory · hover a job to find it in both clusters
      </span>
    </div>
  );
}
