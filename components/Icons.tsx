export const Star = () => (
  <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3l2.7 5.7 6.3.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z" />
  </svg>
);

export const Arrow = () => (
  <svg className="arr" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);

export const Close = () => (
  <svg viewBox="0 0 20 20">
    <path d="M4 4l12 12M16 4L4 16" />
  </svg>
);

export const Logo = ({ cup, fill }: { cup: string; fill: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <path d="M8 6h24l-3 29H11z" fill={cup} />
    <path d="M10 17c7-5 12 5 20 0l-2 18H12z" fill={fill} />
  </svg>
);
