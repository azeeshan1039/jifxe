export function Stars({
  rating = 5,
  className = "",
}: {
  rating?: number;
  className?: string;
}) {
  return (
    <span className={`stars ${className}`.trim()} aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="9"
          height="9"
          viewBox="0 0 24 24"
          aria-hidden
          fill={i < rating ? "#050505" : "#dddddd"}
        >
          <path d="M12 2.2 14.7 9l7.3.6-5.6 4.7 1.8 7.1L12 17.8 5.8 21.4l1.8-7.1L2 9.6 9.3 9 12 2.2Z" />
        </svg>
      ))}
    </span>
  );
}
