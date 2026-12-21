import Link from "next/link";
export function Mark() {
  return (
    <svg className="mark" aria-hidden viewBox="0 0 40 40" fill="currentColor">
      <path d="M2 15 35 1.8Q39 0 37.6 4L25 37Q23.7 40.5 22 37L17 24 27.6 12.4 15.6 21.3 2 18Q-1.5 17 2 15Z" />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <Mark />
      navi.
    </span>
  );
}
export function Home() {
  return (
    <Link href="/" aria-label="Navi home">
      <Brand />
    </Link>
  );
}
