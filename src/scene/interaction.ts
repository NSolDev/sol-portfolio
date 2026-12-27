import type { ObjectId } from './manifest';

export type InteractionState = 'idle' | 'hovered' | 'active' | 'transitioning' | 'disabled';
export type SceneEvent =
  | { type: 'object-hovered'; id: ObjectId }
  | { type: 'object-hover-ended'; id: ObjectId }
  | { type: 'object-activated'; id: ObjectId }
  | { type: 'object-deactivated'; id: ObjectId };
export type InteractionAction = SceneEvent
  | { type: 'transition-started'; id: ObjectId; target: 'active' | 'idle' }
  | { type: 'transition-finished'; id: ObjectId }
  | { type: 'object-disabled'; id: ObjectId; disabled: boolean };

export interface InteractionModel {
  activeIds: readonly ObjectId[];
  hoveredId: ObjectId | null;
  transitioningId: ObjectId | null;
  transitionTarget: 'active' | 'idle' | null;
  disabledIds: readonly ObjectId[];
}

export const initialInteractionModel: InteractionModel = {
  activeIds: [],
  hoveredId: null,
  transitioningId: null,
  transitionTarget: null,
  disabledIds: [],
};

export function interactionState(model: InteractionModel, id: ObjectId): InteractionState {
  if (model.disabledIds.includes(id)) return 'disabled';
  if (model.transitioningId === id) return 'transitioning';
  if (model.activeIds.includes(id)) return 'active';
  if (model.hoveredId === id) return 'hovered';
  return 'idle';
}

export function reduceInteraction(model: InteractionModel, event: InteractionAction): InteractionModel {
  if (event.type === 'object-disabled') {
    const disabledIds = event.disabled
      ? [...new Set([...model.disabledIds, event.id])]
      : model.disabledIds.filter((id) => id !== event.id);
    return {
      ...model,
      disabledIds,
      activeIds: event.disabled ? model.activeIds.filter((id) => id !== event.id) : model.activeIds,
      transitioningId: event.disabled && model.transitioningId === event.id ? null : model.transitioningId,
      transitionTarget: event.disabled && model.transitioningId === event.id ? null : model.transitionTarget,
    };
  }
  if (model.disabledIds.includes(event.id)) return model;
  if (event.type === 'transition-started') {
    if (model.transitioningId && model.transitioningId !== event.id) return model;
    return {
      ...model,
      activeIds: event.target === 'active' ? [...new Set([...model.activeIds, event.id])] : model.activeIds,
      transitioningId: event.id,
      transitionTarget: event.target,
    };
  }
  if (event.type === 'transition-finished') {
    if (model.transitioningId !== event.id) return model;
    return {
      ...model,
      activeIds: model.transitionTarget === 'active' ? [...new Set([...model.activeIds, event.id])] : model.activeIds.filter((id) => id !== event.id),
      transitioningId: null,
      transitionTarget: null,
    };
  }
  if (event.type === 'object-hovered') return { ...model, hoveredId: event.id };
  if (event.type === 'object-hover-ended') {
    return model.hoveredId === event.id ? { ...model, hoveredId: null } : model;
  }
  if (model.transitioningId) return model;
  if (event.type === 'object-deactivated') {
    return { ...model, activeIds: model.activeIds.filter((id) => id !== event.id) };
  }
  if (event.id === 'cat') return model;
  return model.activeIds.includes(event.id)
    ? { ...model, activeIds: model.activeIds.filter((id) => id !== event.id) }
    : { ...model, activeIds: [...model.activeIds, event.id] };
}

export const objectNames: Record<ObjectId, string> = {
  monitor: 'Monitor', journal: 'Diario', 'fairy-lights': 'Lámpara de la librería',
  'about-me': 'Cuadros', backpack: 'Mochila', turntable: 'Tocadiscos',
  switch: 'TV y Switch', cat: 'Gato', 'corkboard-map': 'Mapa del corcho', 'contact-letter': 'Carta de contacto',
};

export const objectDestinations: Record<'es' | 'en', Record<ObjectId, string>> = {
  es: {
    monitor: 'Proyectos', journal: 'Aprendizaje', 'fairy-lights': 'Habilidades',
    'about-me': 'Sobre mí', backpack: 'Certificaciones', turntable: 'Música',
    switch: 'Aficiones', cat: 'Fotos de Veigar', 'corkboard-map': 'Trayectoria', 'contact-letter': 'Contacto',
  },
  en: {
    monitor: 'Projects', journal: 'Learning', 'fairy-lights': 'Skills',
    'about-me': 'About me', backpack: 'Certifications', turntable: 'Music',
    switch: 'Hobbies', cat: 'Veigar’s photos', 'corkboard-map': 'Career', 'contact-letter': 'Contact',
  },
};
