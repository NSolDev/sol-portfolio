import { Assets, Container, Graphics, Sprite, type Texture } from 'pixi.js';

export async function addTurntableProposal(
  world: Container,
  render: () => void,
  onChange: (playing: boolean) => void,
  isDisposed: () => boolean,
) {
  const texture = await Assets.load<Texture>('/scene/isometric/turntable/turntable-idle-r3.webp');
  if (isDisposed()) return;
  const turntable = new Container({ label: 'turntable-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });
  turntable.position.set(322, 625);
  const body = new Sprite(texture);

  body.pivot.set(750, 710);
  body.scale.set(0.205);
  turntable.addChild(body);
  const notes = new Container({ label: 'turntable-notes', eventMode: 'none', interactiveChildren: false });
  const positions = [[-88, -60], [-73, -77], [-64, -58]];
  positions.forEach(([x, y], index) => {
    const note = new Graphics({ eventMode: 'none' })
      .rect(5, 0, 2, 10).rect(0, 9, 6, 3).rect(1, 8, 5, 1)
      .rect(7, 0, 5, 2).rect(10, 2, 2, 2)
      .fill(['#ed6389', '#eead38', '#3cacee'][index]);
    note.position.set(x, y);
    notes.addChild(note);
  });
  notes.visible = false;
  turntable.addChild(notes);
  const canvas = document.createElement('canvas');
  canvas.width = texture.width; canvas.height = texture.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar el tocadiscos.');
  context.drawImage(texture.source.resource as CanvasImageSource, 0, 0);
  const alpha = context.getImageData(0, 0, canvas.width, canvas.height).data;
  turntable.hitArea = { contains: (x: number, y: number) => {
    const point = body.toLocal({ x, y }, turntable);
    const ix = Math.floor(point.x), iy = Math.floor(point.y);
    return ix >= 0 && iy >= 0 && ix < canvas.width && iy < canvas.height && alpha[(iy * canvas.width + ix) * 4 + 3] >= 128;
  } };
  let touched = false;
  const setPlaying = (value: boolean) => { notes.visible = value; onChange(value); render(); };
  turntable.on('pointerover', (event) => { if (event.pointerType !== 'touch') setPlaying(true); });
  turntable.on('pointerout', (event) => { if (event.pointerType !== 'touch') setPlaying(false); });
  turntable.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setPlaying(touched); } });
  world.addChild(turntable);
  return setPlaying;
}
