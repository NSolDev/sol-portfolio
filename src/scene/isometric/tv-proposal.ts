import { Assets, Container, Graphics, Rectangle, Sprite, Texture } from 'pixi.js';
import { createScreenLightBeam } from './local-light';

export async function addTvProposal(
  world: Container,
  render: () => void,
  onChange: (on: boolean) => void,
  isDisposed: () => boolean,
) {
  const texture = await Assets.load<Texture>('/scene/isometric/tv/tv-switch-r2.webp');
  if (isDisposed()) return;
  const tv = new Container({ label: 'tv-switch-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  tv.position.set(958, 550);
  tv.pivot.set(225, 687);
  tv.scale.set(0.221);

  const body = new Sprite(new Texture({ source: texture.source, frame: new Rectangle(0, 0, 998, texture.height) }));
  const console = new Sprite(new Texture({ source: texture.source, frame: new Rectangle(998, 0, texture.width - 998, texture.height) }));

  console.position.set(998 - 45, 72);

  const screenCorners = [[193, 139], [944, 469], [944, 916], [193, 598]] as const;
  const offScreen = new Graphics().poly(screenCorners.flat()).fill('#242331');
  tv.addChild(body, console, offScreen);
  const canvas = document.createElement('canvas');
  canvas.width = texture.width; canvas.height = texture.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar la televisión.');
  context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
  const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
  tv.hitArea = { contains: (x: number, y: number) => {
    const candidates = [[x, y, x < 998], [x + 45, y - 72, x + 45 >= 998]] as const;
    return candidates.some(([sourceX, sourceY, inside]) => {
      const ix = Math.floor(sourceX), iy = Math.floor(sourceY);
      return inside && ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
    });
  } };
  let touched = false;
  world.addChild(tv);
  const roomPoint = ([x, y]: readonly [number, number]) => {
    const point = world.toLocal({ x, y }, tv);
    return [point.x, point.y] as const;
  };
  const beam = createScreenLightBeam('tv-light-beam', [
    roomPoint(screenCorners[0]), roomPoint(screenCorners[1]),
    roomPoint(screenCorners[2]), roomPoint(screenCorners[3]),
  ], [-87, 114], '#91b5ff');
  const setOn = (value: boolean) => {
    offScreen.visible = !value;
    beam.visible = value;
    onChange(value);
    render();
  };
  tv.on('pointerover', (event) => { if (event.pointerType !== 'touch') setOn(true); });
  tv.on('pointerout', (event) => { if (event.pointerType !== 'touch') setOn(false); });
  tv.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setOn(touched); } });
  world.addChild(beam);
  return setOn;
}
