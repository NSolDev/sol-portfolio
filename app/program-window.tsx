import styles from './program-window.module.css';

export type IconName = 'close' | 'day' | 'sunset' | 'night' | 'rain' | 'sparkles' | 'github' | 'linkedin' | 'cv' | 'mail' | 'chevron' | 'monitor' | 'journal' | 'fairy-lights' | 'about-me' | 'backpack' | 'turntable' | 'switch' | 'cat' | 'corkboard-map' | 'contact-letter';
const paths: Record<IconName, string> = {
  close: 'M6 6l12 12M18 6 6 18',
  day: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m0-14.2-1.5 1.5M6.4 17.6l-1.5 1.5M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
  sunset: 'M2 17h20M4 21h16M6 17a6 6 0 0 1 12 0M12 3v3M4 8l2 2m14-2-2 2',
  night: 'M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z',
  rain: 'M5 15a4 4 0 1 1 .5-8A6 6 0 0 1 17 8a3.5 3.5 0 1 1 2 7H5Zm3 3-1 3m6-3-1 3m6-3-1 3',
  sparkles: 'M10 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Zm9 11v6m-3-3h6',
  github: 'M9 20c-4 1-4-2-6-2m12 4v-3a4 4 0 0 0-1-3c4-.5 6-2 6-6a5 5 0 0 0-1-3c.2-1 .2-2 0-3-2 0-3 1-4 1a11 11 0 0 0-6 0C8 4 7 4 5 4c-.2 1-.2 2 0 3a5 5 0 0 0-1 3c0 4 2 5.5 6 6a4 4 0 0 0-1 3v3',
  linkedin: 'M5 10v10M5 5v.1M10 20V10m0 4a4 4 0 0 1 8 0v6',
  cv: 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', chevron: 'M6 9l6 6 6-6',
  monitor: 'M3 4h18v13H3zM8 21h8m-4-4v4', journal: 'M5 4h14v16H5zM8 8h8m-8 4h6',
  'fairy-lights': 'M12 3v2m0 14v2M3 12h2m14 0h2M12 7l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z',
  'about-me': 'M4 20v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
  backpack: 'M5 8h14v13H5zM9 8V5a3 3 0 0 1 6 0v3M8 13h8v4H8z',
  turntable: 'M4 4h16v16H4zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4v2',
  switch: 'M4 8h16l2 9-4 2-4-4h-4l-4 4-4-2 2-9Zm3 3v5m-2.5-2.5h5m8-1.5h.1m2 2h.1',
  cat: 'M4 5l5 4h6l5-4v11a8 8 0 0 1-16 0V5Zm4 8h.1m7.9 0h.1M10 16l2 1 2-1',
  'corkboard-map': 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15',
  'contact-letter': 'M3 5h18v14H3zM3 6l9 7 9-7',
};
export function InterfaceIcon({ name }: { name: IconName }) {
  return <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export function CloseButton({ onClose, label, className }: { onClose: () => void; label: string; className?: string }) {
  return <button type="button" className={className ? `${styles.dismiss} ${className}` : styles.dismiss} onClick={onClose} aria-label={label}><InterfaceIcon name="close" /></button>;
}

export function PanelClose({ onClose, label }: { onClose: () => void; label: string }) {
  return <div className={styles.dismissRow}><CloseButton onClose={onClose} label={label} /></div>;
}
