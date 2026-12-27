import { Assets, Container, Graphics, Sprite, type Texture } from 'pixi.js';
import { createLightHalo } from './local-light';

export async function addLampProposal(
  world: Container,
  render: () => void,
  onChange: (lit: boolean) => void,
  isDisposed: () => boolean,
) {
  const texture = await Assets.load<Texture>('/scene/isometric/lamp/lamp-off-r1.webp');
  if (isDisposed()) return;


  const response = new Container({ label: 'lamp-local-light', eventMode: 'none', interactiveChildren: false });
  const glow = new Graphics({ eventMode: 'none' });
  for (let layer = 0; layer < 5; layer++) {
    glow.ellipse(818, 350, 23 - layer * 3, 25 - layer * 3).fill({ color: '#ffd14b', alpha: 0.035 });
  }
  const recessMask = new Graphics({ eventMode: 'none' }).poly([798, 318, 839, 337, 839, 379, 798, 360]).fill(0xffffff);
  glow.mask = recessMask;
  response.addChild(glow, recessMask);
  response.visible = false;
  world.addChild(response);

  const lamp = new Container({ label: 'square-lamp-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  lamp.position.set(817, 370);
  lamp.pivot.set(648, 960);
  lamp.scale.set(0.058);
  const body = new Sprite(texture);

  const lightFaces = new Graphics({ eventMode: 'none' })
    .poly([390, 373, 650, 241, 914, 373, 652, 502]).fill('#fff4b8')
    .poly([377, 389, 643, 528, 643, 795, 377, 674]).fill('#ffe695')
    .poly([666, 528, 927, 389, 927, 674, 666, 795]).fill('#ffd76f');
  lightFaces.visible = false;
  lamp.addChild(body, lightFaces);
  const canvas = document.createElement('canvas');
  canvas.width = texture.width; canvas.height = texture.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar la lámpara.');
  context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
  const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
  lamp.hitArea = { contains: (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
  } };
  let touched = false;
  const halo = createLightHalo('lamp-light-halo', [817, 345], 75, '#ffd76f');
  const setLit = (value: boolean) => {
    lightFaces.visible = value;
    response.visible = value;
    halo.visible = value;
    onChange(value);
    render();
  };
  lamp.on('pointerover', (event) => { if (event.pointerType !== 'touch') setLit(true); });
  lamp.on('pointerout', (event) => { if (event.pointerType !== 'touch') setLit(false); });
  lamp.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setLit(touched); } });
  world.addChild(lamp);
  world.addChild(halo);
  return setLit;
}
