import { Container } from 'pixi.js';
import type { ObjectId } from '../manifest';
import { addPcProposal } from './pc-proposal';
import { addJournalProposal } from './journal-proposal';
import { addLetterProposal } from './letter-proposal';
import { addCatProposal } from './cat-proposal';
import { addTurntableProposal } from './turntable-proposal';
import { addTvProposal } from './tv-proposal';
import { addLampProposal } from './lamp-proposal';
import { addMapProposal } from './map-proposal';
import { addPicturesProposal } from './pictures-proposal';
import { addBackpackProposal } from './backpack-proposal';

const approved = [
  ['monitor', 'pc-proposal', addPcProposal],
  ['journal', 'journal-proposal', addJournalProposal],
  ['contact-letter', 'letter-proposal', addLetterProposal],
  ['cat', 'cat-proposal', addCatProposal],
  ['turntable', 'turntable-proposal', addTurntableProposal],
  ['switch', 'tv-switch-proposal', addTvProposal],
  ['fairy-lights', 'square-lamp-proposal', addLampProposal],
  ['corkboard-map', 'cork-map-proposal', addMapProposal],
  ['about-me', 'pictures-proposal', addPicturesProposal],
  ['backpack', 'backpack-proposal', addBackpackProposal],
] as const;


export async function addApprovedObjects(world: Container, render: () => void, isDisposed: () => boolean) {
  const mounted = new Map<ObjectId, { node: Container; setActive: (value: boolean) => void }>();
  const stages = approved.map(() => new Container());
  try {
    // Load in parallel, then publish the layers in their original drawing order.
    const results = await Promise.allSettled(approved.map(async ([id, label, mount], index) => {
      const stage = stages[index];
      const setActive = await mount(stage, render, () => {}, isDisposed);
      if (isDisposed()) return;
      const node = stage.children.find((child) => child.label === label);
      if (!node || !setActive) throw new Error(`No se pudo montar el objeto aprobado: ${id}.`);
      return { id, stage, node, setActive };
    }));
    if (isDisposed()) return mounted;
    const layers = results.map((result) => {
      if (result.status === 'rejected') throw result.reason;
      return result.value;
    });
    for (const layer of layers) {
      if (!layer) continue;
      const { id, stage, node, setActive } = layer;
      for (const child of stage.removeChildren()) world.addChild(child);
      node.removeAllListeners('pointerover');
      node.removeAllListeners('pointerout');
      node.removeAllListeners('pointertap');
      mounted.set(id, { node, setActive });
    }
  } finally {
    stages.forEach((stage) => stage.destroy({ children: true }));
  }
  return mounted;
}
