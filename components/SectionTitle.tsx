type Segment = {
  text: string;
  color: string;
};

export function SectionTitle({
  segments,
  className = "",
}: {
  segments: Segment[];
  className?: string;
}) {
  return (
    <h2 className={`font-oswald font-medium leading-none tracking-normal ${className}`}>
      {segments.map((segment) => (
        <span key={`${segment.text}-${segment.color}`} style={{ color: segment.color }}>
          {segment.text}
        </span>
      ))}
    </h2>
  );
}
