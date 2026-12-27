import { Assets, Container, Graphics, Sprite, type Texture } from 'pixi.js';

export async function addMapProposal(
  world: Container,
  render: () => void,
  onChange: (alternate: boolean) => void,
  isDisposed: () => boolean,
) {
  const [idleTexture, activeTexture] = await Promise.all([
    Assets.load<Texture>('/scene/isometric/map/map-island-r1.webp'),
    Assets.load<Texture>('/scene/isometric/map/map-routes-r1.webp'),
  ]);
  if (isDisposed()) return;
  const board = new Container({ label: 'cork-map-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  board.position.set(946, 255);
  board.pivot.set(294, 66);
  board.scale.set(0.2);
  const body = new Sprite(idleTexture);
  const content = new Sprite(activeTexture);

  const interior = new Graphics({ eventMode: 'none' }).poly([332, 119, 1110, 447, 1110, 998, 332, 643]).fill(0xffffff);
  content.mask = interior;
  content.alpha = 0;
  board.addChild(body, content, interior);
  const canvas = document.createElement('canvas');
  canvas.width = idleTexture.width; canvas.height = idleTexture.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar el tablón.');
  context.drawImage(idleTexture.source.resource as CanvasImageSource, 0, 0);
  const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
  board.hitArea = { contains: (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
  } };
  let touched = false;
  const setAlternate = (value: boolean) => { content.alpha = value ? 1 : 0; onChange(value); render(); };
  board.on('pointerover', (event) => { if (event.pointerType !== 'touch') setAlternate(true); });
  board.on('pointerout', (event) => { if (event.pointerType !== 'touch') setAlternate(false); });
  board.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setAlternate(touched); } });
  world.addChild(board);
  return setAlternate;
}
