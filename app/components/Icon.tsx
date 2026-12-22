const arrow = "M3 10h14m-6-6 6 6-6 6";

const shapes = {
  right: <path d={arrow} />,
  left: <path d={arrow} transform="rotate(180 10 10)" />,
  down: <path d={arrow} transform="rotate(90 10 10)" />,
  external: <path d={arrow} transform="rotate(-45 10 10)" />,
  chevron: <path d="m5 7.5 5 5 5-5" />,
  globe: <>
    <circle cx="10" cy="10" r="8.25" />
    <ellipse cx="10" cy="10" rx="3.5" ry="8.25" />
    <path d="M1.75 10h16.5" />
  </>,
  play: <path d="M5.5 3.5 16 10 5.5 16.5Z" />,
  pause: <path d="M7 4v12m6-12v12" />,
  plus: <path d="M3 10h14M10 3v14" />,
};

export default function Icon({ name }: { name: keyof typeof shapes }) {
  return <svg className={`site-icon icon-${name}`} width="16" height="16" viewBox="0 0 20 20"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" focusable="false">
    {shapes[name]}
  </svg>;
}
