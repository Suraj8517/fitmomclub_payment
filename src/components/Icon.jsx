const ICONS = {
  Heart:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  Activity:"M22 12h-4l-3 9L9 3l-3 9H2",
  User:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  Stethoscope:"M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4M22 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0z",
  Dumbbell:"M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11",
  Check:"M20 6 9 17l-5-5",
  Arrow:"M5 12h14M13 6l6 6-6 6",
  Plus:"M12 5v14M5 12h14",
  Phone:"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  Chat:"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.3A8.5 8.5 0 1 1 21 11.5z",
  Video:"M23 7l-7 5 7 5V7zM1 5h15v14H1z",
  Flame:"M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-3 2-4 5-4 7-2-1-3-3-3-3-2 2-3 4-3 6a7 7 0 0 0 7 7z",
};

export const Icon = ({ name, size = 20, className = "", style }) => (
  <svg style={style} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={ICONS[name]} /></svg>
);
