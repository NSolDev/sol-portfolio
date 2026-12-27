export type ObjectId = 'monitor' | 'journal' | 'fairy-lights' | 'about-me' | 'backpack' | 'turntable' | 'switch' | 'cat' | 'corkboard-map' | 'contact-letter';


export interface SceneObjectSpec {
  id: ObjectId;
  x: number; y: number; width: number; height: number;
  anchor: readonly [number, number]; scale: readonly [number, number];
}
export const room = { width: 1448, height: 1086, backgroundAssetUrl: '/scene/isometric/pc/room-base.webp' } as const;
export const rightWallCorrection = { assetUrl: '/scene/environment/room-corrections/right-wall.webp', x: 1216, y: 250, width: 53, height: 495 } as const;
export const approvedWindowArtwork = {
  day: '/scene/environment/window/day.webp',
  sunset: '/scene/environment/window/sunset.webp',
  night: '/scene/environment/window/night.webp',
  rain: '/scene/environment/window/rain.webp',
} as const;
export const objects = [
  { id: 'monitor', x: 420, y: 310, width: 390, height: 305, anchor: [0, 0], scale: [1, 1] },
  { id: 'journal', x: 450, y: 535, width: 80, height: 65, anchor: [0, 0], scale: [1, 1] },
  { id: 'fairy-lights', x: 798, y: 325, width: 42, height: 55, anchor: [0, 0], scale: [1, 1] },
  { id: 'about-me', x: 1130, y: 335, width: 95, height: 105, anchor: [0, 0], scale: [1, 1] },
  { id: 'backpack', x: 805, y: 570, width: 90, height: 110, anchor: [0, 0], scale: [1, 1] },
  { id: 'turntable', x: 235, y: 525, width: 175, height: 125, anchor: [0, 0], scale: [1, 1] },
  { id: 'switch', x: 940, y: 410, width: 290, height: 220, anchor: [0, 0], scale: [1, 1] },
  { id: 'cat', x: 515, y: 760, width: 115, height: 100, anchor: [0, 0], scale: [1, 1] },
  { id: 'corkboard-map', x: 946, y: 255, width: 180, height: 205, anchor: [0, 0], scale: [1, 1] },
  { id: 'contact-letter', x: 695, y: 715, width: 90, height: 65, anchor: [0, 0], scale: [1, 1] },
] as const satisfies readonly SceneObjectSpec[];
