import { Assets, Container, Graphics, Polygon, Sprite, type Texture } from 'pixi.js';
import { createScreenLightBeam } from './local-light';

export async function addPcProposal(world: Container, render: () => void, onChange: (value: boolean) => void, isDisposed: () => boolean) {
  const pcTexture = await Assets.load<Texture>('/scene/isometric/pc/pc-workstation-r3.webp');
  if (isDisposed()) return;
  const pc = new Container({ label: 'pc-proposal', eventMode: 'static', cursor: 'pointer', interactiveChildren: false });

  const partSpecs = [
    { id: 'monitor', outline: [0, 0, 854, 0, 854, 630, 760, 679, 550, 762, 0, 762], dx: 0, dy: 0 },
    { id: 'tower', outline: [854, 0, 1448, 0, 1448, 638, 900, 638, 854, 610], dx: 0, dy: 0 },
    { id: 'keyboard', outline: [0, 762, 550, 762, 760, 679, 854, 630, 900, 638, 942, 750, 1448, 750, 1448, 1086, 0, 1086], dx: 0, dy: 0 },
    { id: 'mouse', outline: [900, 638, 1448, 638, 1448, 750, 942, 750], dx: -20, dy: -12 },
  ];
  const parts = partSpecs.map((spec) => {
    const node = new Container({ label: spec.id, eventMode: 'none' });
    const sprite = new Sprite(pcTexture);
    const region = new Polygon(spec.outline);
    const mask = new Graphics().poly(spec.outline).fill(0xffffff);
    sprite.mask = mask;
    node.position.set(spec.dx, spec.dy);
    node.addChild(sprite, mask);
    pc.addChild(node);
    return { ...spec, node, region };
  });
  const monitor = parts.find((part) => part.id === 'monitor')!.node;

  monitor.pivot.set(650, 700);
  monitor.position.set(650, 700);
  monitor.rotation = -0.027;

  const screenCorners = [[474, 469], [831, 334], [831, 577], [474, 712]] as const;
  const screen = new Graphics().poly(screenCorners.flat()).fill('#242331');
  monitor.addChild(screen);

  pc.position.set(346, 278);
  pc.scale.set(0.32);
  world.addChild(pc);
  const roomPoint = ([x, y]: readonly [number, number]) => {
    const point = world.toLocal({ x, y }, monitor);
    return [point.x, point.y] as const;
  };
  const beam = createScreenLightBeam('monitor-light-beam', [
    roomPoint(screenCorners[0]), roomPoint(screenCorners[1]),
    roomPoint(screenCorners[2]), roomPoint(screenCorners[3]),
  ], [87, 108], '#70bfff');
  world.addChild(beam);

  const image = pcTexture.source.resource as CanvasImageSource;
  const pixels = document.createElement('canvas');
  pixels.width = pcTexture.width;
  pixels.height = pcTexture.height;
  const context = pixels.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No se pudo preparar el área del PC.');
  context.drawImage(image, 0, 0);
  const alpha = context.getImageData(0, 0, pixels.width, pixels.height).data;
  pc.hitArea = { contains: (x: number, y: number) => {
    return parts.some(({ node, region }) => {
      const point = node.toLocal({ x, y }, pc);
      const ix = Math.floor(point.x), iy = Math.floor(point.y);
      return region.contains(point.x, point.y) && ix >= 0 && iy >= 0 && ix < pixels.width && iy < pixels.height && alpha[(iy * pixels.width + ix) * 4 + 3] >= 128;
    });
  } };


  const setPower = (value: boolean) => {
    screen.visible = !value;
    beam.visible = value;
    onChange(value);
    render();
  };
  let touched = false;
  pc.on('pointerover', (event) => { if (event.pointerType !== 'touch') setPower(true); });
  pc.on('pointerout', (event) => { if (event.pointerType !== 'touch') setPower(false); });
  pc.on('pointertap', (event) => { if (event.pointerType === 'touch') { touched = !touched; setPower(touched); } });
  return setPower;
}
