import { Assets, Container, Graphics, Sprite, type Texture } from 'pixi.js';

export async function addPicturesProposal(world: Container, render: () => void, onChange: (value: boolean) => void, isDisposed: () => boolean) {
  const [idle, alternate] = await Promise.all([
    Assets.load<Texture>('/scene/isometric/pictures/pictures-idle-r1.webp'),
    Assets.load<Texture>('/scene/isometric/pictures/pictures-alternate-r1.webp'),
  ]);
  if (isDisposed()) return;
  const pictures = new Container({ label: 'pictures-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  pictures.position.set(1132, 338);
  pictures.pivot.set(313, 110);
  pictures.scale.set(0.105);
  const body = new Sprite(idle);
  const content = new Sprite(alternate);

  const interiors = new Graphics().poly([370, 202, 619, 326, 619, 667, 370, 548]).fill(0xffffff)
    .poly([792, 510, 1051, 631, 1051, 915, 792, 785]).fill(0xffffff);
  content.mask = interiors;
  content.alpha = 0;
  pictures.addChild(body, content, interiors);
  const canvas = document.createElement('canvas');
  canvas.width = idle.width; canvas.height = idle.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar el área de los cuadros.');
  context.drawImage(idle.source.resource as CanvasImageSource, 0, 0);
  const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
  pictures.hitArea = { contains: (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
  } };
  let touched = false;
  const setAlternate = (value: boolean) => { content.alpha = value ? 1 : 0; onChange(value); render(); };
  pictures.on('pointerover', (event) => { if (event.pointerType !== 'touch') setAlternate(true); });
  pictures.on('pointerout', (event) => { if (event.pointerType !== 'touch') setAlternate(false); });
  pictures.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setAlternate(touched); } });
  world.addChild(pictures);
  return setAlternate;
}
