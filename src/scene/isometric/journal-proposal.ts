import { Assets, Container, Sprite, type Texture } from 'pixi.js';


export async function addJournalProposal(
  world: Container,
  render: () => void,
  onChange: (open: boolean) => void,
  isDisposed: () => boolean,
) {
  const [closedTexture, openTexture] = await Promise.all([
    Assets.load<Texture>('/scene/isometric/journal/journal-closed-original.webp'),
    Assets.load<Texture>('/scene/isometric/journal/journal-open-original-design.webp'),
  ]);
  if (isDisposed()) return;
  const journal = new Container({ label: 'journal-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });

  journal.position.set(480, 565);

  function stateSprite(texture: Texture, binding: readonly [number, number]) {
    const canvas = document.createElement('canvas');
    canvas.width = texture.width;
    canvas.height = texture.height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('No se pudo preparar el diario.');
    context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const sprite = new Sprite(texture);
    sprite.pivot.set(...binding);

    sprite.scale.set(0.075);
    sprite.rotation = -0.07;
    journal.addChild(sprite);
    return { sprite, contains: (x: number, y: number) => {
      const point = sprite.toLocal({ x, y }, journal);
      const ix = Math.floor(point.x), iy = Math.floor(point.y);
      return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && pixels[(iy * canvas.width + ix) * 4 + 3] >= 128;
    } };
  }

  const closed = stateSprite(closedTexture, [634, 536]);
  const opened = stateSprite(openTexture, [774, 515]);
  opened.sprite.visible = false;
  let open = false;
  let touched = false;
  const setOpen = (value: boolean) => {
    open = value;
    closed.sprite.visible = !value;
    opened.sprite.visible = value;
    onChange(value);
    render();
  };
  journal.hitArea = { contains: (x: number, y: number) => (open ? opened : closed).contains(x, y) };
  journal.on('pointerover', (event) => { if (event.pointerType !== 'touch') setOpen(true); });
  journal.on('pointerout', (event) => { if (event.pointerType !== 'touch') setOpen(false); });
  journal.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setOpen(touched); } });
  world.addChild(journal);
  return setOpen;
}
