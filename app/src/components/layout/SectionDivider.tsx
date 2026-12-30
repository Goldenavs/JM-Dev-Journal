export interface SectionDividerProps {
  from: 'dark' | 'paper';
  to: 'dark' | 'paper';
}

const SURFACE_HEX: Record<'dark' | 'paper', string> = {
  dark: '#0D0D0D',
  paper: '#ECEAE4',
};

const SURFACE_BG: Record<'dark' | 'paper', string> = {
  dark: 'bg-bg-dark',
  paper: 'bg-bg-paper',
};

export function SectionDivider({ from, to }: SectionDividerProps) {
  const toFill = SURFACE_HEX[to];
  const strokeColor = from === 'dark' ? '#262626' : '#16161626';

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none ${SURFACE_BG[from]}`}
    >
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-10 md:h-12"
      >
        <path d="M0 48H1440V22H1080L1044 6H396L360 22H0V48Z" fill={toFill} />
        <path
          d="M0 22H360L396 6H1044L1080 22H1440"
          stroke={strokeColor}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
