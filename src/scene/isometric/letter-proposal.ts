import { Assets, Container, Sprite, type Texture } from 'pixi.js';

export async function addLetterProposal(
  world: Container,
  render: () => void,
  onChange: (open: boolean) => void,
  isDisposed: () => boolean,
) {
  const textures = await Promise.all([
    Assets.load<Texture>('/scene/isometric/letter/letter-closed-r1.webp'),
    Assets.load<Texture>('/scene/isometric/letter/letter-open-r1.webp'),
  ]);
  if (isDisposed()) return;
  const letter = new Container({ label: 'letter-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  letter.position.set(740, 752);
  const states = textures.map((texture, index) => {
    const sprite = new Sprite(texture);

    sprite.pivot.set(634, index === 0 ? 677 : 702);
    sprite.scale.set(0.085);
    letter.addChild(sprite);
    const canvas = document.createElement('canvas');
    canvas.width = texture.width; canvas.height = texture.height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('No se pudo preparar la carta.');
    context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
    const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
    return { sprite, contains: (x: number, y: number) => {
      const point = sprite.toLocal({ x, y }, letter);
      const ix = Math.floor(point.x), iy = Math.floor(point.y);
      return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
    } };
  });
  states[1].sprite.visible = false;
  let open = false;
  let touched = false;
  const setOpen = (value: boolean) => {
    open = value;
    states[0].sprite.visible = !value;
    states[1].sprite.visible = value;
    onChange(value);
    render();
  };
  letter.hitArea = { contains: (x: number, y: number) => states[open ? 1 : 0].contains(x, y) };
  letter.on('pointerover', (event) => { if (event.pointerType !== 'touch') setOpen(true); });
  letter.on('pointerout', (event) => { if (event.pointerType !== 'touch') setOpen(false); });
  letter.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setOpen(touched); } });
  world.addChild(letter);
  return setOpen;
}
