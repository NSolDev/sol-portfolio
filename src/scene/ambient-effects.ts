import { Container, Graphics, Sprite, Texture } from 'pixi.js';

export type Atmosphere = 'day' | 'sunset' | 'night' | 'rain';
export type LitAtmosphere = Exclude<Atmosphere, 'day'>;
type RGB = readonly [number, number, number];

const lightProfiles: Record<LitAtmosphere, { ambient: RGB; window: RGB; lamp: RGB; lampStrength: number; saturation: number; shadow: number }> = {
  sunset: { ambient: [190, 168, 194], window: [255, 221, 185], lamp: [255, 220, 174], lampStrength: .48, saturation: .96, shadow: .10 },
  night: { ambient: [137, 147, 190], window: [174, 193, 230], lamp: [255, 214, 157], lampStrength: .82, saturation: .86, shadow: .16 },
  rain: { ambient: [164, 181, 202], window: [208, 222, 237], lamp: [255, 221, 176], lampStrength: .67, saturation: .83, shadow: .07 },
};


const panes = [
  [386,273,410,263,410,438,403,445,392,456,383,463,379,471,360,482,354,456,350,437,362,411,372,380,380,340,387,303],
  [424,263,529,212,529,415,479,439,477,431,468,423,456,420,445,420,439,411,431,408,424,411],
  [542,208,630,165,632,187,635,205,640,225,644,242,648,260,648,364,542,414],
];
const deskPlane = [357,554,660,426,778,478,461,606];
const width = 1448;
const height = 1086;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function smoothstep(a: number, b: number, value: number) {
  const t = clamp((value - a) / (b - a));
  return t * t * (3 - 2 * t);
}
function blend(a: RGB, b: RGB, amount: number): RGB {
  return [mix(a[0], b[0], amount), mix(a[1], b[1], amount), mix(a[2], b[2], amount)];
}
const luminance = (r: number, g: number, b: number) => .2126 * r + .7152 * g + .0722 * b;



function illumination(x: number, y: number) {


  const dx = x - 505;
  const dy = y - 442;
  const along = (dx - dy / .44) * .5;
  const inward = (dx + dy / .44) * .5;
  const incoming = Math.exp(-((along / 215) ** 2 + ((inward - 65) / 300) ** 2)) * smoothstep(-160, 12, inward);
  const wallBounce = .48 * Math.exp(-(((x - 510) / 185) ** 2 + ((y - 335) / 150) ** 2));
  const window = Math.max(incoming, wallBounce);
  const lamp = Math.exp(-(((x - 468) / 122) ** 2 + ((y - 493) / 87) ** 2));
  return { window, lamp };
}

function surfaceTint(mode: LitAtmosphere, windowLight: number, lampLight: number): RGB {
  const profile = lightProfiles[mode];
  const ambient = blend(profile.ambient, profile.window, windowLight);
  return blend(ambient, profile.lamp, lampLight * profile.lampStrength);
}


export function objectLightingTint(mode: Atmosphere, x: number, y: number) {
  if (mode === 'day') return 0xffffff;
  const light = illumination(x, y);
  const lit = surfaceTint(mode, light.window, light.lamp);
  return (Math.round(lit[0]) << 16) | (Math.round(lit[1]) << 8) | Math.round(lit[2]);
}

function polygon(ctx: CanvasRenderingContext2D, points: number[]) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
}


function rasterMask(shapes: number[][]) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = '#fff';
  for (const shape of shapes) {
    polygon(ctx, shape);
    ctx.fill();
  }
  return ctx.getImageData(0, 0, width, height).data;
}

function gradeRoom(mode: LitAtmosphere, r: number, g: number, b: number, x: number, y: number, desk: number, window: number, lamp: number): RGB {
  const luma = luminance(r, g, b);
  const profile = lightProfiles[mode];

  const materialResponse = smoothstep(24, 144, luma);
  const shadow = 1 - profile.shadow * (1 - smoothstep(30, 116, luma));
  const base: RGB = [mix(luma, r, profile.saturation), mix(luma, g, profile.saturation), mix(luma, b, profile.saturation)];
  const ambient = surfaceTint(mode, window, lamp);
  const lampLight = lamp * materialResponse * profile.lampStrength;
  let red = base[0] * ambient[0] / 255 * shadow + 24 * lampLight;
  let green = base[1] * ambient[1] / 255 * shadow + 14 * lampLight;
  let blue = base[2] * ambient[2] / 255 * shadow + 5 * lampLight;
  if (mode === 'sunset' && desk > 0) {

    const dx = x - 485;
    const dy = y - 478;
    const along = (dx - dy / .44) * .5;
    const inward = (dx + dy / .44) * .5;
    const beam = Math.exp(-((along / 135) ** 2 + ((inward - 56) / 156) ** 2));
    const penumbra = 6 + Math.max(0, inward) * .06;
    const mullions = Math.max(Math.exp(-(((along + 32) / penumbra) ** 2)), Math.exp(-(((along - 45) / penumbra) ** 2)));
    const light = beam * (1 - .72 * mullions) * materialResponse * desk;
    red += 25 * light;
    green += 15 * light;
    blue += 5 * light;
  } else if (desk > 0) {

    const diffuse = window * materialResponse * desk;
    red += (mode === 'rain' ? 5 : 2) * diffuse;
    green += 7 * diffuse;
    blue += 12 * diffuse;
  }
  return [red, green, blue];
}

export function createWindowRain() {
  const container = new Container({ label: 'window-rain', eventMode: 'none' });
  const mask = new Graphics({ eventMode: 'none' });
  for (const shape of panes) mask.poly(shape).fill(0xffffff);
  const drops = new Graphics({ label: 'window-rain-drops', eventMode: 'none' });
  const period = 54;
  for (let tile = -2; tile < 7; tile++) {
    for (let i = 0; i < 10; i++) {
      const x = 350 + (i * 73 + 19) % 300;
      const y = 160 + tile * period + (i * 17) % period;
      const length = 6 + (i % 3) * 3;
      drops.rect(x, y, 1, length).fill({ color: 0xc3dfec, alpha: i % 4 === 0 ? .38 : .20 });
      drops.rect(x - 1, y + length, 1, 3).fill({ color: 0xc3dfec, alpha: .20 });
    }
  }
  container.addChild(drops, mask);
  drops.mask = mask;
  return { container, drops, period };
}

export function createRoomSurface(baseImage: CanvasImageSource, correction: { image: CanvasImageSource; x: number; y: number }) {
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  const ctx = surface.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(baseImage, 0, 0, width, height);
  ctx.drawImage(correction.image, correction.x, correction.y);

  const frame = ctx.getImageData(0, 0, width, height);
  const { data } = frame;

  const distance = new Uint8Array(width * height);
  for (let i = 0; i < distance.length; i++) distance[i] = data[i * 4 + 3] < 128 ? 0 : 255;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (x > 0) distance[i] = Math.min(distance[i], distance[i - 1] + 1);
      if (y > 0) distance[i] = Math.min(distance[i], distance[i - width] + 1);
    }
  }
  for (let y = height - 1; y >= 0; y--) {
    for (let x = width - 1; x >= 0; x--) {
      const i = y * width + x;
      if (x < width - 1) distance[i] = Math.min(distance[i], distance[i + 1] + 1);
      if (y < height - 1) distance[i] = Math.min(distance[i], distance[i + width] + 1);
      const p = i * 4;
      if (distance[i] > 7 || data[p + 3] === 0) continue;
      const luma = luminance(data[p], data[p + 1], data[p + 2]);
      const amount = (1 - smoothstep(25, 60, luma)) * (1 - smoothstep(4, 8, distance[i])) * .90;

      data[p] = mix(data[p], 49, amount);
      data[p + 1] = mix(data[p + 1], 59, amount);
      data[p + 2] = mix(data[p + 2], 87, amount);
    }
  }
  ctx.putImageData(frame, 0, 0);
  return surface;
}

export function createLighting(mode: LitAtmosphere, baseImage: CanvasImageSource) {
  const source = document.createElement('canvas');
  source.width = width;
  source.height = height;
  const sourceContext = source.getContext('2d', { willReadFrequently: true })!;
  sourceContext.drawImage(baseImage, 0, 0, width, height);
  const base = sourceContext.getImageData(0, 0, width, height).data;
  const desk = rasterMask([deskPlane]);
  const overlay = document.createElement('canvas');
  overlay.width = width;
  overlay.height = height;
  const ctx = overlay.getContext('2d')!;
  const frame = ctx.createImageData(width, height);


  const step = 4;
  const columns = Math.ceil(width / step);
  const rows = Math.ceil(height / step);
  const field = new Float32Array(columns * rows * 2);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const { window, lamp } = illumination(column * step + step / 2, row * step + step / 2);
      const offset = (row * columns + column) * 2;
      field[offset] = window;
      field[offset + 1] = lamp;
    }
  }
  for (let y = 0; y < height; y++) {
    const fieldRow = Math.floor(y / step) * columns;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;


      const coverage = smoothstep(232, 252, base[i + 3]);
      if (coverage === 0) continue;
      const r = base[i], g = base[i + 1], b = base[i + 2];
      const offset = (fieldRow + Math.floor(x / step)) * 2;
      const roomColor = gradeRoom(mode, r, g, b, x, y, desk[i + 3] / 255, field[offset], field[offset + 1]);

      const alpha = .82 * coverage;
      frame.data[i] = (roomColor[0] - r * (1 - alpha)) / alpha;
      frame.data[i + 1] = (roomColor[1] - g * (1 - alpha)) / alpha;
      frame.data[i + 2] = (roomColor[2] - b * (1 - alpha)) / alpha;
      frame.data[i + 3] = 255 * alpha;
    }
  }
  ctx.putImageData(frame, 0, 0);
  const sprite = new Sprite(Texture.from(overlay));
  sprite.label = `${mode}-ambient-light`;
  sprite.eventMode = 'none';
  return sprite;
}

export function makeOutline(contains: (x: number,y: number) => boolean, bounds: {x:number;y:number;width:number;height:number}) {
  const g = new Graphics({eventMode:'none'}); const step=3;

  const grid = new Set<string>(); const key = (x:number,y:number) => `${x},${y}`;
  for(let y=bounds.y-12;y<bounds.y+bounds.height+12;y+=step) for(let x=bounds.x-12;x<bounds.x+bounds.width+12;x+=step) if(contains(x,y)) grid.add(key(x,y));
  for(let y=bounds.y-15;y<bounds.y+bounds.height+15;y+=step) for(let x=bounds.x-15;x<bounds.x+bounds.width+15;x+=step) {
    if(grid.has(key(x,y))) continue;
    if([[step,0],[-step,0],[0,step],[0,-step]].some(([dx,dy])=>grid.has(key(x+dx,y+dy)))) g.rect(x-1,y-1,4,4);
  }
  g.fill({color:0x9fe5ff,alpha:.95});g.visible=false;return g;
}
