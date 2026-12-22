import Link from "next/link";
const arrow =
  "M2 16.7 36.6 1.5Q39.3.3 38.4 3L26.3 38Q25.4 40.6 24.1 38L17.9 25.1 30.4 10.1 14.7 22.1 2.2 19Q-.6 18.3 2 16.7Z";
const letters =
  "M46 36V5H53L67 24V5H74.5V36H67.5L53.5 17V36ZM95 13H102V36H95V33.4C89.6 39.9 77 36.5 77 24.5S89.6 9.1 95 15.6ZM95 24.5A5.35 5.9 0 1 0 84.3 24.5A5.35 5.9 0 1 0 95 24.5ZM103 13H111L116 28.3L121 13H128.7L120 36H111.7ZM130 13H137.4V36H130ZM129.5 6.2A4.2 4.2 0 1 0 137.9 6.2A4.2 4.2 0 1 0 129.5 6.2Z";
export function Mark() {
  return (
    <svg className="mark" aria-hidden viewBox="0 0 40 40" fill="currentColor">
      <path d={arrow} />
    </svg>
  );
}
export function Brand() {
  return (
    <svg
      className="brand"
      role="img"
      aria-label="Navi"
      viewBox="0 0 139 40"
      fill="currentColor"
    >
      <path fill="#235bfa" d={arrow} />
      <path fillRule="evenodd" d={letters} />
    </svg>
  );
}
export function Home() {
  return (
    <Link href="/#home" aria-label="Navi home">
      <Brand />
    </Link>
  );
}
