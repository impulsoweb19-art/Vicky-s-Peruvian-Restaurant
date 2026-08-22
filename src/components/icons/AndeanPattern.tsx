export function AndeanPattern(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <path
          key={i}
          d={`M${i * 20} 24 L${i * 20 + 10} 4 L${i * 20 + 20} 24`}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
