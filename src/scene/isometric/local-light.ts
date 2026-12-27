import { BlurFilter, Graphics, type Container } from 'pixi.js';
import type { Atmosphere } from '../ambient-effects';

type Point = readonly [number, number];
type ScreenCorners = readonly [Point, Point, Point, Point];

const lightIntensity: Record<Atmosphere, number> = {
  day: .32,
  sunset: .68,
  rain: .82,
  night: 1,
};

const localLightLabels = new Set(['monitor-light-beam', 'tv-light-beam', 'lamp-light-halo', 'lamp-local-light']);

export function applyLocalLightAtmosphere(world: Container, mode: Atmosphere) {
  for (const child of world.children) {
    if (localLightLabels.has(child.label)) child.alpha = lightIntensity[mode];
  }
}

function finishBeam(beam: Graphics) {
  const blur = new BlurFilter({ strength: 4, quality: 3, kernelSize: 7, blendMode: 'add' });
  beam.filters = [blur];
  beam.once('destroyed', () => blur.destroy());
  beam.visible = false;
  return beam;
}


export function createScreenLightBeam(label: string, screen: ScreenCorners, direction: Point, color: string) {
  const beam = new Graphics({ label, eventMode: 'none' });
  const center: Point = [
    screen.reduce((sum, point) => sum + point[0], 0) / 4,
    screen.reduce((sum, point) => sum + point[1], 0) / 4,
  ];
  const segments = 36;
  for (let index = 0; index < segments; index++) {
    const distance = index / (segments - 1);
    const spread = 1 + .42 * distance;
    const opacity = .008 * (1 - distance) ** 1.6;
    for (let layer = 0; layer < 5; layer++) {
      const size = spread * (1 - layer * .065);
      const plane = screen.flatMap(([x, y]) => [
        center[0] + (x - center[0]) * size + direction[0] * distance,
        center[1] + (y - center[1]) * size + direction[1] * distance,
      ]);
      beam.poly(plane).fill({ color, alpha: opacity });
    }
  }
  return finishBeam(beam);
}


export function createLightHalo(
  label: string,
  center: Point,
  radius: number,
  color: string,
) {
  const halo = new Graphics({ label, eventMode: 'none' });
  const layers = 28;
  for (let index = 0; index < layers; index++) {
    const distance = index / layers;
    halo.circle(center[0], center[1], radius * (1 - distance))
      .fill({ color, alpha: .018 * Math.sin(Math.PI * distance / 2) });
  }
  return finishBeam(halo);
}
