export default function Legend() {
  return (
    <div className="legend" aria-label="Legend">
      <span className="legend-title">Reading the bars</span>
      <span className="legend-item">
        <span className="swatch job-inference" aria-hidden /> Inference <em>small</em>
      </span>
      <span className="legend-item">
        <span className="swatch job-training" aria-hidden /> Training <em>medium</em>
      </span>
      <span className="legend-item">
        <span className="swatch job-finetune" aria-hidden /> Fine-tune <em>large</em>
      </span>
      <span className="legend-item">
        <span className="swatch swatch-idle" aria-hidden /> Idle
      </span>
      <span className="legend-item">
        <span className="swatch swatch-stranded" aria-hidden /> <span aria-hidden>⚠</span> Idle while
        jobs wait
      </span>
      <span className="legend-note">
        Bar width = share of GPU compute · thin bar = memory · white line = job progress · hover a
        job to find it in both clusters
      </span>
    </div>
  );
}
