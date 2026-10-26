/**
 * MartSupport mark: a conversation bubble holding a shopping cart, with a
 * "confirmed" check badge. Drawn on a 64-unit grid; the bubble + tail group is
 * optically centred in the circle. The badge sits on a yellow ring that
 * "cuts" the bubble corner so the shapes stay crisp at favicon sizes.
 */
export default function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="32" fill="#FFC220" />
      <g transform="translate(0 -1)">
        <path
          d="M22 14H42A10 10 0 0 1 52 24V34A10 10 0 0 1 42 44H32L25 51C24 52 22.8 51.4 22.8 50.2V44H22A10 10 0 0 1 12 34V24A10 10 0 0 1 22 14Z"
          fill="#0B1F3A"
        />
        <path
          d="M21.5 22.5h3.2l2.7 11.5h11.2l2.6-8.7H25.2"
          fill="none"
          stroke="#FFC220"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="28.6" cy="38.2" r="1.9" fill="#FFC220" />
        <circle cx="37.2" cy="38.2" r="1.9" fill="#FFC220" />
        <circle cx="47" cy="18" r="10.5" fill="#FFC220" />
        <circle cx="47" cy="18" r="8" fill="#FFFFFF" />
        <path
          d="M43.4 18.2l2.7 2.7 4.7-5.4"
          fill="none"
          stroke="#0B1F3A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
