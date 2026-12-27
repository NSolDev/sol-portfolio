import { Assets, Container, Sprite, type Texture } from 'pixi.js';

export async function addBackpackProposal(world: Container, render: () => void, onChange: (value: boolean) => void, isDisposed: () => boolean) {
  const [closed, open] = await Promise.all([
    Assets.load<Texture>('/scene/isometric/backpack/backpack-closed-r1.webp'),
    Assets.load<Texture>('/scene/isometric/backpack/backpack-open-r1.webp'),
  ]);
  if (isDisposed()) return;
  const backpack = new Container({ label: 'backpack-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  backpack.position.set(851, 676);
  backpack.pivot.set(795, 930);
  backpack.scale.set(0.12);
  const closedSprite = new Sprite(closed);
  const openSprite = new Sprite(open);

  openSprite.position.set(-20, -12);
  openSprite.visible = false;
  backpack.addChild(closedSprite, openSprite);
  const states = [closed, open].map((texture, index) => {
    const canvas = document.createElement('canvas');
    canvas.width = texture.width; canvas.height = texture.height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('No se pudo preparar el área de la mochila.');
    context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
    return { width: canvas.width, height: canvas.height, alpha: context.getImageData(0, 0, canvas.width, canvas.height).data, dx: index ? -20 : 0, dy: index ? -12 : 0 };
  });
  let opened = false;
  backpack.hitArea = { contains: (x: number, y: number) => {
    const state = states[opened ? 1 : 0];
    const ix = Math.floor(x - state.dx), iy = Math.floor(y - state.dy);
    return ix >= 0 && iy >= 0 && ix < state.width && iy < state.height && state.alpha[(iy * state.width + ix) * 4 + 3] >= 128;
  } };
  let touched = false;
  const setOpen = (value: boolean) => { opened = value; closedSprite.visible = !value; openSprite.visible = value; onChange(value); render(); };
  backpack.on('pointerover', (event) => { if (event.pointerType !== 'touch') setOpen(true); });
  backpack.on('pointerout', (event) => { if (event.pointerType !== 'touch') setOpen(false); });
  backpack.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setOpen(touched); } });
  world.addChild(backpack);
  return setOpen;
}
