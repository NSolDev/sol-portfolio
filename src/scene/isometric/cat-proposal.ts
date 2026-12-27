import { Assets, Container, Graphics, Sprite, type Texture } from 'pixi.js';

export async function addCatProposal(
  world: Container,
  render: () => void,
  onChange: (happy: boolean) => void,
  isDisposed: () => boolean,
) {
  const texture = await Assets.load<Texture>('/scene/isometric/cat/cat-sleeping-r1.webp');
  if (isDisposed()) return;
  const cat = new Container({ label: 'cat-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  cat.position.set(570, 817);
  const canvas = document.createElement('canvas');
  canvas.width = texture.width; canvas.height = texture.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar el gato.');
  context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
  const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let left = canvas.width, top = canvas.height, right = -1, bottom = -1;
  for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) {
    if (alpha[(y * canvas.width + x) * 4 + 3] < 128) continue;
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  if (right < left) throw new Error('El asset del gato está vacío.');
  const body = new Sprite(texture);
  body.pivot.set((left + right) / 2, (top + bottom) / 2);
  body.scale.set(105 / (right - left + 1));
  cat.addChild(body);
  const hearts = new Container({ label: 'cat-hearts', eventMode: 'none', interactiveChildren: false });
  const positions = [[25, -40], [39, -51], [51, -38]];
  positions.forEach(([x, y], index) => {
    const heart = new Graphics({ eventMode: 'none' })
      .poly([0, 2, 1, 1, 3, 1, 4, 2, 5, 1, 7, 1, 8, 2, 8, 4, 4, 8, 0, 4])
      .fill(index === 1 ? '#f54f72' : '#f879a3')
      .stroke({ color: '#81375c', width: 1 })
      .rect(1, 2, 2, 1).fill('#ffccdd');
    heart.position.set(x, y);
    hearts.addChild(heart);
  });
  hearts.visible = false;
  cat.addChild(hearts);
  cat.hitArea = { contains: (x: number, y: number) => {
    const point = body.toLocal({ x, y }, cat);
    const ix = Math.floor(point.x), iy = Math.floor(point.y);
    return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
  } };
  let touched = false;
  const setHappy = (value: boolean) => { hearts.visible = value; onChange(value); render(); };
  cat.on('pointerover', (event) => { if (event.pointerType !== 'touch') setHappy(true); });
  cat.on('pointerout', (event) => { if (event.pointerType !== 'touch') setHappy(false); });
  cat.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setHappy(touched); } });
  world.addChild(cat);
  return setHappy;
}
