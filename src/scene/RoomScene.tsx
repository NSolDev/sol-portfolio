'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Application } from 'pixi.js';
import { gsap } from 'gsap';
import { approvedWindowArtwork, objects, rightWallCorrection, room, type ObjectId } from './manifest';
import { objectDestinations, objectNames, type SceneEvent } from './interaction';
import { addApprovedObjects } from './isometric/approved-objects';
import { applyLocalLightAtmosphere } from './isometric/local-light';
import type { Atmosphere, LitAtmosphere } from './ambient-effects';
import { InterfaceIcon } from '../../app/program-window';

const cameraConfig = {
  roomLeft: 184,
  roomRight: 1272,
  hintViewport: { width: 1100, height: 760 },
  hintOverflow: 24,
  dragThreshold: 8,
} as const;


const visibleRoomWidth = cameraConfig.roomRight - cameraConfig.roomLeft;
const roomCenterX = (cameraConfig.roomLeft + cameraConfig.roomRight) / 2;

function roomScale(width: number, height: number) {
  return Math.min(width / visibleRoomWidth, height / room.height) * .96;
}
const englishObjectNames: Record<import('./manifest').ObjectId, string> = {
  monitor: 'Monitor', journal: 'Journal', 'fairy-lights': 'Bookshelf lamp', 'about-me': 'Framed artwork',
  backpack: 'Backpack', turntable: 'Turntable', switch: 'TV and Switch', cat: 'Cat', 'corkboard-map': 'Corkboard map', 'contact-letter': 'Contact letter',
};

const touchHintDelay = 420;
const touchHintDuration = 4000;
type HintSource = 'mouse' | 'keyboard' | 'touch';
type ObjectHint = { id: ObjectId; x: number; y: number; anchorOffset: number; below: boolean; source: HintSource };
type SparklePoint = { x: number; y: number };
type AmbientSparkles = {
  layer: import('pixi.js').Container;
  nodes: readonly [import('pixi.js').Graphics, import('pixi.js').Graphics];
  anchors: SparklePoint[];
  lastShown: number;
};


let previousRelease: Promise<void> = Promise.resolve();

export type MonitorPowerState = 'idle' | 'powering-on' | 'active' | 'powering-off';

export function RoomScene({
  onInteractionEvent,
  activeObjectIds,
  onMonitorPowerStateChange,
  locale,
  onEmptyRoomClick,
  inert = false,
  ambientSparklesEnabled,
  atmosphere = 'day',
  windowArtwork,
}: {
  onInteractionEvent: (event: SceneEvent) => void;
  activeObjectIds: readonly import('./manifest').ObjectId[];
  onMonitorPowerStateChange: (state: MonitorPowerState) => void;
  locale: 'es' | 'en';
  onEmptyRoomClick: () => void;
  inert?: boolean;
  ambientSparklesEnabled: boolean;
  atmosphere?: Atmosphere;

  windowArtwork?: Partial<Record<Atmosphere, string>>;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const interactionEventRef = useRef(onInteractionEvent);
  const activeObjectIdsRef = useRef(activeObjectIds);
  const transitionRefs = useRef(new Map<import('./manifest').ObjectId, (active: boolean) => void>());
  const sceneObjectRefs = useRef(new Map<import('./manifest').ObjectId, import('pixi.js').Container>());
  const monitorPowerStateChangeRef = useRef(onMonitorPowerStateChange);
  const localeRef = useRef(locale);
  const inertRef = useRef(inert);
  const emptyRoomClickRef = useRef(onEmptyRoomClick);
  const ambientSparklesControlRef = useRef<(enabled: boolean) => void>(() => {});
  const ambientSparklesEnabledRef = useRef(ambientSparklesEnabled);
  const atmosphereRef = useRef(atmosphere);
  const atmosphereControlRef = useRef<(mode: Atmosphere) => void>(() => {});
  const resetHintRef = useRef<() => void>(() => {});
  activeObjectIdsRef.current = activeObjectIds;
  interactionEventRef.current = onInteractionEvent;
  monitorPowerStateChangeRef.current = onMonitorPowerStateChange;
  localeRef.current = locale;
  inertRef.current = inert;
  emptyRoomClickRef.current = onEmptyRoomClick;
  ambientSparklesEnabledRef.current = ambientSparklesEnabled && !inert;
  atmosphereRef.current = atmosphere;
  useEffect(() => { ambientSparklesControlRef.current(ambientSparklesEnabled && !inert); }, [ambientSparklesEnabled, inert]);
  useEffect(() => { atmosphereControlRef.current(atmosphere); }, [atmosphere]);
  const [status, setStatus] = useState('Cargando habitación…');
  const [isLoading, setIsLoading] = useState(true);
  const [cameraCanMove, setCameraCanMove] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [objectHint, setObjectHint] = useState<ObjectHint | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let app: Application | undefined;
    let initialized = false;
    let observer: ResizeObserver | undefined;
    let resize: (() => void) | undefined;
    let resolutionQuery: MediaQueryList | undefined;
    let removeViewportListeners: () => void = () => {};
    let removeGestureListeners: () => void = () => {};
    let release: () => void = () => {};
    const waitForPrevious = previousRelease;
    previousRelease = new Promise<void>((resolve) => { release = resolve; });
    let pixi: typeof import('pixi.js') | undefined;
    let reducedMotionQuery: MediaQueryList | undefined;
    let onReducedMotionChange: (() => void) | undefined;
    let sparkleTimer: ReturnType<typeof setTimeout> | undefined;
    let sparkleTimeline: gsap.core.Timeline | undefined;
    let sparklesEnabled = false;
    let setSparklesEnabled = (_enabled: boolean) => {};
    let removeSparkleVisibilityListener = () => {};
    const sparkleLayers = new Map<ObjectId, AmbientSparkles>();
    let sparkleOrder = 0;
    let world: import('pixi.js').Container | undefined;
    let surfaceTexture: import('pixi.js').Texture | undefined;
    const lightingLayers = new Map<LitAtmosphere, import('pixi.js').Sprite>();
    const landscapeLayers = new Map<Atmosphere, import('pixi.js').Sprite>();
    const artworkTextures = new Map<Atmosphere, import('pixi.js').Texture>();
    let landscapeTransition: gsap.core.Tween | undefined;
    let windowRainAnimation: gsap.core.Tween | undefined;
    let keyboardNavigation = false;
    let touchHitAreas = false;
    let suppressTap = false;
    let touchHoldTimer: ReturnType<typeof setTimeout> | undefined;
    let touchHintTimer: ReturnType<typeof setTimeout> | undefined;
    let heldObjectId: ObjectId | null = null;
    let gesture: {
      pointerId: number; pointerType: string; startX: number; startY: number; lastX: number; lastY: number;
      cameraX: number; cameraY: number; dragging: boolean;
    } | undefined;

    const showObjectHint = (id: ObjectId, x: number, y: number, source: HintSource) => {
      const horizontalMargin = Math.min(80, host.clientWidth / 2);
      const sidebar = host.closest('.experience')?.querySelector<HTMLElement>('.sidebar:not([inert])');
      const sidebarBounds = sidebar?.getBoundingClientRect();
      const hostBounds = host.getBoundingClientRect();
      const overlapsPanel = sidebarBounds && y + hostBounds.top >= sidebarBounds.top - 40;
      const sidebarRight = overlapsPanel ? sidebarBounds.right - hostBounds.left : 0;
      const minimumX = host.clientWidth - sidebarRight >= horizontalMargin * 2
        ? Math.max(horizontalMargin, sidebarRight + horizontalMargin)
        : horizontalMargin;
      const hintX = Math.max(minimumX, Math.min(host.clientWidth - horizontalMargin, x));
      const below = y < 72;
      setObjectHint({
        id,
        x: hintX,
        y: below ? Math.max(12, Math.min(host.clientHeight - 44, y + 14)) : Math.max(42, y - 14),
        anchorOffset: x - hintX,
        below,
        source,
      });
    };
    const hideObjectHint = (id: ObjectId) => setObjectHint((hint) => hint?.id === id ? null : hint);
    const clearTouchHold = () => {
      clearTimeout(touchHoldTimer);
      touchHoldTimer = undefined;
    };
    const clearTouchHint = () => {
      clearTimeout(touchHintTimer);
      touchHintTimer = undefined;
      heldObjectId = null;
      setObjectHint((hint) => hint?.source === 'touch' ? null : hint);
    };
    const resetObjectHint = () => {
      clearTouchHold();
      clearTouchHint();
      setObjectHint(null);
    };
    resetHintRef.current = resetObjectHint;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') { keyboardNavigation = true; resetObjectHint(); }
      if (event.key === 'Enter' || event.key === ' ') suppressTap = false;
      if (event.key === 'Escape') resetObjectHint();
    };
    window.addEventListener('keydown', onKeyDown, true);

    const setup = (async () => {
      await waitForPrevious;
      if (cancelled) return;
      pixi = await import('pixi.js');
      const { createLighting, createRoomSurface, createWindowRain, makeOutline, objectLightingTint } = await import('./ambient-effects');
      if (cancelled) return;
      app = new pixi.Application();
      await app.init({
        width: Math.max(1, host.clientWidth), height: Math.max(1, host.clientHeight),
        autoStart: false, autoDensity: true, antialias: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        backgroundAlpha: 0, preference: 'webgl',
        accessibilityOptions: { enabledByDefault: true, deactivateOnMouseMove: false },
      });
      app.canvas.setAttribute('aria-label', localeRef.current === 'es' ? 'Habitación isométrica de Sol, con escritorio, librería y objetos interactivos.' : "Sol's isometric room, with a desk, bookshelf, and interactive objects.");
      initialized = true;
      if (cancelled) return;
      const readInitialAtmosphere = () => {
        const theme = document.documentElement.dataset.theme;
        return !windowArtwork && (theme === 'day' || theme === 'sunset' || theme === 'night' || theme === 'rain') ? theme : atmosphereRef.current;
      };
      const landscapeRequests = new Map<Atmosphere, Promise<void>>();
      const loadLandscape = (mode: Atmosphere): Promise<void> => {
        if (mode === 'day' || artworkTextures.has(mode)) return Promise.resolve();
        const pending = landscapeRequests.get(mode);
        if (pending) return pending;
        const asset = windowArtwork?.[mode] ?? approvedWindowArtwork[mode];
        const request = pixi!.Assets.load<import('pixi.js').Texture>(asset).then((texture) => {
          if (!cancelled) artworkTextures.set(mode, texture);
        }).catch((error: unknown) => {
          console.warn(`No se pudo cargar el paisaje ${mode}.`, error);
        }).finally(() => { landscapeRequests.delete(mode); });
        landscapeRequests.set(mode, request);
        return request;
      };
      const initialAtmosphere = readInitialAtmosphere();
      const roomAssets = Promise.all([
        pixi.Assets.load<import('pixi.js').Texture>(room.backgroundAssetUrl),
        pixi.Assets.load<import('pixi.js').Texture>(rightWallCorrection.assetUrl),
        loadLandscape(initialAtmosphere),
      ]);
      world = new pixi.Container({ label: 'room', eventMode: 'passive' });
      const sceneWorld = world;
      app.stage.addChild(sceneWorld);
      // Start the objects while the background downloads. Keep rejections handled until mounting finishes.
      const objectMount = addApprovedObjects(sceneWorld, () => { if (!cancelled) app?.render(); }, () => cancelled)
        .then(mounted => ({ mounted }), (error: unknown) => ({ error }));
      const [background, wallTexture] = await roomAssets;
      if (cancelled) return;
      if (background.width !== room.width || background.height !== room.height) {
        throw new Error('La base de la habitación tiene dimensiones incorrectas.');
      }
      if (wallTexture.width !== rightWallCorrection.width || wallTexture.height !== rightWallCorrection.height) {
        throw new Error('La corrección de la pared tiene dimensiones incorrectas.');
      }
      const roomSurface = createRoomSurface(background.source.resource as CanvasImageSource, {
        image: wallTexture.source.resource as CanvasImageSource,
        x: rightWallCorrection.x,
        y: rightWallCorrection.y,
      });
      surfaceTexture = pixi.Texture.from(roomSurface);
      const base = new pixi.Sprite({ texture: surfaceTexture, label: 'canonical-room-base' });
      sceneWorld.addChildAt(base, 0);
      const windowLayers = new pixi.Container({ label: 'window-landscapes', eventMode: 'none' });
      const windowRain = createWindowRain();
      windowRain.container.visible = false;
      sceneWorld.addChildAt(windowLayers, 1);
      sceneWorld.addChildAt(windowRain.container, 2);
      reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      let currentAtmosphere: Atmosphere | undefined;
      const renderScene = () => { if (!cancelled) app?.render(); };
      const syncWindowRain = () => {
        windowRainAnimation?.kill();
        windowRainAnimation = undefined;
        windowRain.container.visible = currentAtmosphere === 'rain';
        windowRain.drops.y = 0;
        if (windowRain.container.visible && !reducedMotionQuery?.matches && !document.hidden) {
          windowRainAnimation = gsap.to(windowRain.drops, { y: windowRain.period, duration: 1.05, ease: 'none', repeat: -1, onUpdate: renderScene });
        }
        renderScene();
      };
      const settleLandscape = (mode: Atmosphere) => {
        landscapeTransition?.kill();
        landscapeTransition = undefined;
        landscapeLayers.forEach((layer, key) => {
          layer.visible = mode !== 'day' && key === mode;
          layer.alpha = 1;
        });
      };
      const tintFor = (mode: Atmosphere, id: ObjectId) => {
        const object = objects.find(candidate => candidate.id === id);
        return object ? objectLightingTint(mode, object.x + object.width / 2, object.y + object.height / 2) : 0xffffff;
      };
      const configureAtmosphere = (mode: Atmosphere) => {
        if (currentAtmosphere === mode) return;
        const previous = currentAtmosphere;
        if (previous) settleLandscape(previous);
        currentAtmosphere = mode;
        lightingLayers.forEach(layer => { layer.visible = false; });
        if (mode !== 'day') {
          let layer = lightingLayers.get(mode);
          if (!layer) {
            layer = createLighting(mode, roomSurface);
            sceneWorld.addChildAt(layer, 1);
            lightingLayers.set(mode, layer);
          }
          layer.visible = true;
        }
        let landscape = landscapeLayers.get(mode);
        if (!landscape) {
          const artwork = artworkTextures.get(mode);
          if (artwork) {
            landscape = new pixi!.Sprite({ texture: artwork, label: `${mode}-window-artwork`, eventMode: 'none' });
            landscape.position.set(350, 160);
            landscapeLayers.set(mode, landscape);
            windowLayers.addChild(landscape);
          }
        }
        if (landscape) {
          windowLayers.setChildIndex(landscape, windowLayers.children.length - 1);
          landscape.visible = true;
          if (previous && !reducedMotionQuery?.matches) {
            landscape.alpha = 0;
            landscapeTransition = gsap.to(landscape, {
              alpha: 1, duration: .32, ease: 'power1.inOut', onUpdate: renderScene,
              onComplete: () => { settleLandscape(mode); renderScene(); },
            });
          } else settleLandscape(mode);
        } else settleLandscape(mode);
        syncWindowRain();
        sceneObjectRefs.current.forEach((container, id) => {
          container.tint = tintFor(mode, id);
        });
        applyLocalLightAtmosphere(sceneWorld, mode);
        if (!cancelled) app?.render();
      };
      let requestedAtmosphere = initialAtmosphere;
      const requestAtmosphere = (mode: Atmosphere) => {
        requestedAtmosphere = mode;
        if (mode === 'day' || artworkTextures.has(mode)) {
          configureAtmosphere(mode);
          return;
        }
        void loadLandscape(mode).then(() => {
          if (!cancelled && requestedAtmosphere === mode) configureAtmosphere(mode);
        });
      };
      atmosphereControlRef.current = requestAtmosphere;
      configureAtmosphere(initialAtmosphere);
      const latestAtmosphere = readInitialAtmosphere();
      if (latestAtmosphere !== initialAtmosphere) requestAtmosphere(latestAtmosphere);
      base.eventMode = 'static';
      base.on('pointertap', () => {
        if (suppressTap) { suppressTap = false; return; }
        emptyRoomClickRef.current();
      });
      app.canvas.setAttribute('role', 'img');
      host.appendChild(app.canvas);
      const renderBackgroundPreview = () => {
        if (!app || !world || cancelled) return;
        const width = Math.max(1, Math.ceil(host.clientWidth));
        const height = Math.max(1, Math.ceil(host.clientHeight));
        const scale = roomScale(width, height);
        app.renderer.resize(width, height, Math.min(window.devicePixelRatio || 1, 2));
        app.canvas.style.setProperty('width', '100%', 'important');
        app.canvas.style.setProperty('height', '100%', 'important');
        world.scale.set(scale);
        world.position.set(width / 2 - roomCenterX * scale, (height - room.height * scale) / 2);
        app.render();
      };
      observer = new ResizeObserver(renderBackgroundPreview);
      observer.observe(host);
      window.addEventListener('resize', renderBackgroundPreview);
      removeViewportListeners = () => window.removeEventListener('resize', renderBackgroundPreview);
      renderBackgroundPreview();
      setStatus('');
      const objectResult = await objectMount;
      if (cancelled) return;
      if ('error' in objectResult) throw objectResult.error;
      const { mounted } = objectResult;
      applyLocalLightAtmosphere(sceneWorld, currentAtmosphere ?? atmosphereRef.current);
      observer.disconnect();
      observer = undefined;
      window.removeEventListener('resize', renderBackgroundPreview);
      removeViewportListeners = () => {};
      let reduceMotion = reducedMotionQuery.matches;
      let revealFocusedObject = (_object: import('./manifest').SceneObjectSpec) => {};
      const exactHits = Array.from(mounted.values(), ({ node }) => ({ node, area: node.hitArea! }));
      for (const object of objects) {
        const { node: container, setActive } = mounted.get(object.id)!;
        sceneObjectRefs.current.set(object.id, container);

        container.boundsArea = new pixi.Rectangle(
          (object.x - container.x) / container.scale.x + container.pivot.x,
          (object.y - container.y) / container.scale.y + container.pivot.y,
          object.width / container.scale.x, object.height / container.scale.y,
        );

        const exactHit = container.hitArea!;
        const boundsArea = container.boundsArea;
        container.hitArea = Object.assign({ contains: (x: number, y: number) => {
          if (exactHit.contains(x, y)) return true;
          if (!touchHitAreas || object.width > 120 || object.height > 120) return false;
          const scaleX = sceneWorld.scale.x * container.scale.x;
          const scaleY = sceneWorld.scale.y * container.scale.y;
          const targetSize = object.id === 'fairy-lights' ? 44 : 36;
          const padX = Math.min(16, Math.max(0, (targetSize - boundsArea.width * scaleX) / 2)) / scaleX;
          const padY = Math.min(16, Math.max(0, (targetSize - boundsArea.height * scaleY) / 2)) / scaleY;
          if ((!padX && !padY) || x < boundsArea.x - padX || y < boundsArea.y - padY ||
              x > boundsArea.right + padX || y > boundsArea.bottom + padY) return false;
          return !exactHits.some(({ node, area }) => {
            if (node === container) return false;
            const point = node.toLocal({ x, y }, container);
            return area.contains(point.x, point.y);
          });
        } }, boundsArea);
        container.accessible = true;
        container.accessibleType = 'button';
        const objectName = (localeRef.current === 'es' ? objectNames : englishObjectNames)[object.id];
        container.accessibleTitle = objectName;
        const action = localeRef.current === 'es' ? 'Abrir' : 'Open';
        container.accessibleHint = `${objectName}. ${action} ${objectDestinations[localeRef.current][object.id]}.`;
        container.accessiblePointerEvents = 'none';
        container.tabIndex = 0;
        container.tint = tintFor(currentAtmosphere ?? atmosphereRef.current, object.id);
        let outline: import('pixi.js').Graphics | undefined;
        let hovered = false;
        const update = (active: boolean) => {
          const enabled = active || hovered;
          const sparkles = sparkleLayers.get(object.id);
          if (sparkles) sparkles.layer.visible = !enabled;
          container.tint = tintFor(currentAtmosphere ?? atmosphereRef.current, object.id);

          setActive(enabled);
          if (enabled && !outline) {
            const padding = 18;
            outline = makeOutline((x, y) => {
              const point = container.toLocal({ x, y }, sceneWorld);
              return exactHit.contains(point.x, point.y);
            }, { x: object.x - padding, y: object.y - padding, width: object.width + 2 * padding, height: object.height + 2 * padding });
            sceneWorld.addChild(outline);
          }
          if (outline) {
            outline.visible = enabled && !inertRef.current;
            outline.alpha = hovered ? .72 : .5;
          }
          if (!cancelled) app?.render();
          if (object.id === 'monitor') monitorPowerStateChangeRef.current(enabled ? 'active' : 'idle');
        };
        transitionRefs.current.set(object.id, update);
        container.on('pointerover', (event) => {
          if (event.pointerType === 'touch' || gesture?.dragging) return;
          hovered = true;
          update(activeObjectIdsRef.current.includes(object.id));
          interactionEventRef.current({ type: 'object-hovered', id: object.id });
          showObjectHint(object.id, event.global.x, event.global.y, 'mouse');
        });
        container.on('mouseover', () => {
          if (!keyboardNavigation) return;
          hovered = true;
          update(activeObjectIdsRef.current.includes(object.id));
          revealFocusedObject(object);
          const bounds = container.getBounds();
          showObjectHint(object.id, bounds.x + bounds.width / 2, bounds.y, 'keyboard');
        });
        container.on('mouseout', () => {
          if (!keyboardNavigation) return;
          hovered = false;
          update(activeObjectIdsRef.current.includes(object.id));
          hideObjectHint(object.id);
        });
        container.on('pointerout', (event) => {
          hovered = false;
          update(activeObjectIdsRef.current.includes(object.id));
          interactionEventRef.current({ type: 'object-hover-ended', id: object.id });
          if (event.pointerType !== 'touch' || heldObjectId !== object.id) hideObjectHint(object.id);
        });
        container.on('pointerdown', (event) => {
          if (event.pointerType !== 'touch' || gesture?.pointerId !== event.pointerId) return;
          const { x, y } = event.global;
          const pointerId = event.pointerId;
          clearTouchHold();
          touchHoldTimer = setTimeout(() => {
            if (cancelled || inertRef.current || !gesture || gesture.pointerId !== pointerId || gesture.dragging) return;
            heldObjectId = object.id;
            suppressTap = true;
            setHasNavigated(true);
            showObjectHint(object.id, x, y, 'touch');
          }, touchHintDelay);
        });
        container.on('pointertap', (event) => {
          event.stopPropagation();
          if (suppressTap) { suppressTap = false; return; }
          resetObjectHint();
          if (event.pointerType === 'touch') setHasNavigated(true);
          interactionEventRef.current({ type: 'object-activated', id: object.id });
        });

        const anchors: SparklePoint[] = [];
        const preferred = { x: object.x + object.width * .62, y: object.y + object.height * .35 };
        for (let row = 1; row <= 9; row++) {
          for (let column = 1; column <= 9; column++) {
            const point = { x: object.x + object.width * column / 10, y: object.y + object.height * row / 10 };
            const local = container.toLocal(point, sceneWorld);
            if (exactHit.contains(local.x, local.y)) anchors.push(point);
          }
        }
        anchors.sort((a, b) => Math.hypot(a.x - preferred.x, a.y - preferred.y) - Math.hypot(b.x - preferred.x, b.y - preferred.y));

        const primary = new pixi.Graphics({ eventMode: 'none' })
          .rect(-2, -9, 4, 18).rect(-9, -2, 18, 4).rect(-5, -5, 10, 10).fill('#7695c8')
          .rect(-1, -7, 2, 14).rect(-7, -1, 14, 2).rect(-4, -4, 8, 8).fill('#dceeff')
          .rect(-2, -2, 4, 4).fill('#fffdf0');
        const secondary = new pixi.Graphics({ eventMode: 'none' })
          .rect(-1, -4, 2, 8).rect(-4, -1, 8, 2).fill('#c1dcf8')
          .rect(-1, -1, 2, 2).fill('#fffdf0');
        primary.alpha = 0;
        secondary.alpha = 0;
        secondary.position.set(13, -9);
        const sparkleLayer = new pixi.Container({ label: `${object.id}:ambient-sparkles`, eventMode: 'none', interactiveChildren: false });
        sparkleLayer.addChild(primary, secondary);
        sceneWorld.addChild(sparkleLayer);
        sparkleLayers.set(object.id, { layer: sparkleLayer, nodes: [primary, secondary], anchors, lastShown: 0 });
      }
      const clearSparkleFrame = () => {
        sparkleLayers.forEach(({ nodes }) => nodes.forEach((node) => { node.alpha = 0; }));
      };
      const stopSparkles = () => {
        clearTimeout(sparkleTimer);
        sparkleTimer = undefined;
        sparkleTimeline?.kill();
        sparkleTimeline = undefined;
        clearSparkleFrame();
        app?.render();
      };
      const desktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
      let sparkleTurn = 0;
      const scheduleSparkles = (delay = sparkleTurn === 0 ? 160 : 450) => {
        clearTimeout(sparkleTimer);
        if (cancelled || !sparklesEnabled || reduceMotion || document.hidden) return;
        sparkleTimer = setTimeout(() => {
          sparkleTimer = undefined;
          if (cancelled || !sparklesEnabled || reduceMotion || document.hidden) return;
          if (inertRef.current || gesture?.dragging) { scheduleSparkles(700); return; }

          const viewport = host.getBoundingClientRect();
          const candidates = [...sparkleLayers.entries()].flatMap(([id, sparkles]) => {
            if (!sparkles.layer.visible || !sceneObjectRefs.current.get(id)?.visible || heldObjectId === id) return [];
            const anchor = sparkles.anchors.find((point) => {
              const x = sceneWorld.position.x + point.x * sceneWorld.scale.x;
              const y = sceneWorld.position.y + point.y * sceneWorld.scale.y;
              if (x < 14 || x > viewport.width - 14 || y < 14 || y > viewport.height - 14) return false;

              return host.contains(document.elementFromPoint(viewport.left + x, viewport.top + y));
            });
            return anchor ? [{ id, sparkles, anchor }] : [];
          });


          const desktop = desktopPointer.matches;
          const firstTurn = sparkleTurn === 0;
          const openingObjects: readonly ObjectId[] = desktop ? ['monitor', 'switch'] : ['fairy-lights', 'monitor'];
          const openingPriority = (id: ObjectId) => {
            const index = openingObjects.indexOf(id);
            return index < 0 ? openingObjects.length : index;
          };
          const count = sparkleTurn % 2 === 1 ? 1 : 2;
          const chosen = candidates.sort((a, b) => firstTurn
            ? openingPriority(a.id) - openingPriority(b.id)
            : a.sparkles.lastShown - b.sparkles.lastShown).slice(0, count);
          if (!chosen.length) { scheduleSparkles(700); return; }
          sparkleTurn++;
          const timeline = gsap.timeline({
            onUpdate: () => app?.render(),
            onComplete: () => {
              sparkleTimeline = undefined;
              clearSparkleFrame();
              app?.render();
              scheduleSparkles(1550 + Math.random() * 550);
            },
          });
          sparkleTimeline = timeline;

          chosen.forEach(({ id, sparkles, anchor }, index) => {
            sparkles.lastShown = ++sparkleOrder;
            sparkles.layer.position.set(anchor.x, anchor.y);

            const smallLamp = !desktop && id === 'fairy-lights';
            const minimumSize = smallLamp ? 11 : 8;
            sparkles.layer.scale.set(desktop ? 1 : Math.max(1, minimumSize / (18 * sceneWorld.scale.x)));
            const [primary, secondary] = sparkles.nodes;
            const start = index * .42;
            timeline.to(primary, { alpha: smallLamp ? .86 : .78, duration: .28, ease: 'sine.out' }, start)
              .to(primary, { alpha: 0, duration: .45, ease: 'sine.inOut' }, start + .62)
              .to(secondary, { alpha: .5, duration: .24, ease: 'sine.out' }, start + .18)
              .to(secondary, { alpha: 0, duration: .38, ease: 'sine.inOut' }, start + .65);
          });
        }, delay);
      };
      setSparklesEnabled = (enabled) => {
        if (enabled === sparklesEnabled) return;
        sparklesEnabled = enabled;
        stopSparkles();
        if (enabled) scheduleSparkles();
      };
      const onVisibilityChange = () => {
        if (document.hidden) stopSparkles();
        else scheduleSparkles();
        syncWindowRain();
      };
      document.addEventListener('visibilitychange', onVisibilityChange);
      removeSparkleVisibilityListener = () => document.removeEventListener('visibilitychange', onVisibilityChange);
      ambientSparklesControlRef.current = setSparklesEnabled;
      setSparklesEnabled(ambientSparklesEnabledRef.current);
      onReducedMotionChange = () => {
        reduceMotion = reducedMotionQuery!.matches;
        if (reduceMotion && currentAtmosphere) settleLandscape(currentAtmosphere);
        syncWindowRain();
        if (reduceMotion) stopSparkles();
        else scheduleSparkles();
      };
      reducedMotionQuery.addEventListener('change', onReducedMotionChange);
      app.canvas.setAttribute('role', 'img');
      app.canvas.setAttribute('aria-label', localeRef.current === 'es' ? 'Habitación isométrica de Sol, con escritorio, librería y objetos interactivos.' : "Sol's isometric room, with a desk, bookshelf, and interactive objects.");
      let viewportWidth = Math.max(1, host.getBoundingClientRect().width);
      let viewportHeight = Math.max(1, host.getBoundingClientRect().height);
      const clampCamera = () => {
        if (!app || !world) return;
        const scaledWidth = visibleRoomWidth * world.scale.x;
        const scaledHeight = room.height * world.scale.y;
        const minX = viewportWidth - cameraConfig.roomRight * world.scale.x - 12;
        const maxX = -cameraConfig.roomLeft * world.scale.x + 12;
        const minY = viewportHeight - scaledHeight;
        world.position.set(
          scaledWidth <= viewportWidth ? viewportWidth / 2 - roomCenterX * world.scale.x : Math.min(maxX, Math.max(minX, world.position.x)),
          scaledHeight <= viewportHeight ? (viewportHeight - scaledHeight) / 2 : Math.min(0, Math.max(minY, world.position.y)),
        );
      };
      revealFocusedObject = (object) => {
        if (!app || !world) return;
        const left = world.position.x + object.x * world.scale.x;
        const top = world.position.y + object.y * world.scale.y;
        const right = left + object.width * object.scale[0] * world.scale.x;
        const bottom = top + object.height * object.scale[1] * world.scale.y;
        const margin = 28;
        if (left < margin) world.position.x += margin - left;
        else if (right > viewportWidth - margin) world.position.x -= right - (viewportWidth - margin);
        if (top < margin) world.position.y += margin - top;
        else if (bottom > viewportHeight - margin) world.position.y -= bottom - (viewportHeight - margin);
        clampCamera();
        app.render();
        host.scrollLeft = 0;
        host.scrollTop = 0;
      };
      activeObjectIdsRef.current.forEach((id) => transitionRefs.current.get(id)?.(true));
      const canvas = app.canvas;
      const onPointerDown = (event: PointerEvent) => {
        if (event.target !== canvas) return;
        keyboardNavigation = false;
        if (gesture || (event.pointerType === 'mouse' && event.button !== 0)) return;
        touchHitAreas = event.pointerType === 'touch';
        resetObjectHint();
        suppressTap = false;
        gesture = {
          pointerId: event.pointerId, pointerType: event.pointerType, startX: event.clientX, startY: event.clientY,
          lastX: event.clientX, lastY: event.clientY,
          cameraX: world?.position.x ?? 0, cameraY: world?.position.y ?? 0, dragging: false,
        };
        try { canvas.setPointerCapture(event.pointerId); } catch { /* Pointer may already have been cancelled. */ }
      };
      const onPointerMove = (event: PointerEvent) => {
        if (!gesture) {
          touchHitAreas = event.pointerType === 'touch';
          if (keyboardNavigation) setObjectHint(null);
          keyboardNavigation = false;
          return;
        }
        if (gesture.pointerId !== event.pointerId || !world) return;
        gesture.lastX = event.clientX;
        gesture.lastY = event.clientY;
        const deltaX = event.clientX - gesture.startX;
        const deltaY = event.clientY - gesture.startY;
        if (!gesture.dragging && Math.hypot(deltaX, deltaY) >= cameraConfig.dragThreshold) {
          gesture.dragging = true;
          suppressTap = true;
          resetObjectHint();
          stopSparkles();
          scheduleSparkles(700);
          setHasNavigated(true);
        }
        if (!gesture.dragging) return;
        event.preventDefault();
        world.position.set(gesture.cameraX + deltaX, gesture.cameraY + deltaY);
        clampCamera();
        app?.render();
      };
      const onPointerUp = (event: PointerEvent) => {
        if (!gesture || gesture.pointerId !== event.pointerId) return;
        clearTouchHold();
        if (heldObjectId) touchHintTimer = setTimeout(clearTouchHint, touchHintDuration);
        if (gesture.dragging) scheduleSparkles();
        gesture = undefined;
      };
      const onPointerCancel = (event: PointerEvent) => {
        if (gesture?.pointerId !== event.pointerId) return;
        resetObjectHint();
        gesture = undefined;
      };
      const onLostPointerCapture = (event: PointerEvent) => {
        onPointerCancel(event);
      };
      const onContextMenu = (event: MouseEvent) => {
        if (gesture?.pointerType === 'touch' || heldObjectId || (event instanceof PointerEvent && event.pointerType === 'touch')) event.preventDefault();
      };

      host.addEventListener('pointerdown', onPointerDown, { capture: true });
      canvas.addEventListener('pointermove', onPointerMove, { capture: true, passive: false });
      canvas.addEventListener('pointerup', onPointerUp, true);
      canvas.addEventListener('pointercancel', onPointerCancel, true);
      canvas.addEventListener('lostpointercapture', onLostPointerCapture, true);
      canvas.addEventListener('contextmenu', onContextMenu);
      removeGestureListeners = () => {
        host.removeEventListener('pointerdown', onPointerDown, true);
        canvas.removeEventListener('pointermove', onPointerMove, true);
        canvas.removeEventListener('pointerup', onPointerUp, true);
        canvas.removeEventListener('pointercancel', onPointerCancel, true);
        canvas.removeEventListener('lostpointercapture', onLostPointerCapture, true);
        canvas.removeEventListener('contextmenu', onContextMenu);
      };
      resize = () => {
        if (!app || !world || cancelled) return;
        resetObjectHint();
        const bounds = host.getBoundingClientRect();
        const width = Math.max(1, Math.ceil(bounds.width));
        const height = Math.max(1, Math.ceil(bounds.height));
        const resolution = Math.min(window.devicePixelRatio || 1, 2);
        const oldScale = world.scale.x || 1;
        const centerX = (viewportWidth / 2 - world.position.x) / oldScale;
        const centerY = (viewportHeight / 2 - world.position.y) / oldScale;
        viewportWidth = width;
        viewportHeight = height;
        app.renderer.resize(width, height, resolution);
        app.canvas.style.setProperty('width', '100%', 'important');
        app.canvas.style.setProperty('height', '100%', 'important');
        const coverScale = roomScale(width, height);
        world.scale.set(coverScale);
        const initial = !cameraInitialized;
        world.position.set(
          width / 2 - (initial ? roomCenterX : centerX) * coverScale,
          height / 2 - (initial ? room.height / 2 : centerY) * coverScale,
        );
        clampCamera();
        cameraInitialized = true;
        const overflowX = visibleRoomWidth * coverScale - width;
        const overflowY = room.height * coverScale - height;
        setCameraCanMove((width <= cameraConfig.hintViewport.width || height <= cameraConfig.hintViewport.height)
          && (overflowX > cameraConfig.hintOverflow || overflowY > cameraConfig.hintOverflow));
        if (gesture) {
          gesture.startX = gesture.lastX;
          gesture.startY = gesture.lastY;
          gesture.cameraX = world.position.x;
          gesture.cameraY = world.position.y;
        }
        app.render();
      };
      let cameraInitialized = false;
      observer = new ResizeObserver(resize);
      observer.observe(host);
      const watchResolution = () => {
        if (resolutionQuery) resolutionQuery.removeEventListener('change', onResolutionChange);
        resolutionQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
        resolutionQuery.addEventListener('change', onResolutionChange, { once: true });
      };
      const onResolutionChange = () => { resize?.(); watchResolution(); };
      watchResolution();
      window.addEventListener('resize', resize);
      window.visualViewport?.addEventListener('resize', resize);
      removeViewportListeners = () => {
        window.visualViewport?.removeEventListener('resize', resize!);
        resolutionQuery?.removeEventListener('change', onResolutionChange);
      };
      resize();
      setStatus('');
      setIsLoading(false);
      // Fetch other landscapes once the room and its interactive objects are ready.
      for (const mode of ['sunset', 'night', 'rain'] as const) void loadLandscape(mode);
    })().catch((error: unknown) => {
      if (!cancelled) {
        setStatus(error instanceof Error ? error.message : 'No se pudo mostrar la habitación.');
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
      transitionRefs.current.clear();
      sceneObjectRefs.current.clear();
      clearTimeout(sparkleTimer);
      clearTimeout(touchHoldTimer);
      clearTimeout(touchHintTimer);
      sparkleTimeline?.kill();
      landscapeTransition?.kill();
      windowRainAnimation?.kill();
      removeSparkleVisibilityListener();
      ambientSparklesControlRef.current = () => {};
      atmosphereControlRef.current = () => {};
      resetHintRef.current = () => {};
      if (reducedMotionQuery && onReducedMotionChange) reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      observer?.disconnect();
      if (resize) window.removeEventListener('resize', resize);
      removeViewportListeners();
      window.removeEventListener('keydown', onKeyDown, true);
      removeGestureListeners();
      void setup.then(async () => {
        try {
          lightingLayers.forEach(layer => {
            layer.removeFromParent();
            layer.destroy({ texture: true, textureSource: true });
          });
          lightingLayers.clear();
          landscapeLayers.forEach(layer => {
            layer.removeFromParent();

            layer.destroy();
          });
          landscapeLayers.clear();
          if (initialized) app?.destroy({ removeView: true }, { children: true });
          surfaceTexture?.destroy(true);
        } finally { release(); }
      });
    };
  }, []);

  useEffect(() => {
    objects.forEach(({ id }) => transitionRefs.current.get(id)?.(activeObjectIds.includes(id)));
    resetHintRef.current();
  }, [activeObjectIds, inert]);

  useEffect(() => { if (inert) resetHintRef.current(); }, [inert]);

  useEffect(() => {
    const names = locale === 'es' ? objectNames : englishObjectNames;
    sceneObjectRefs.current.forEach((container, id) => {
      container.accessibleTitle = names[id];
      const active = activeObjectIds.includes(id);
      const action = locale === 'es' ? (active ? 'Cerrar' : 'Abrir') : (active ? 'Close' : 'Open');
      container.accessibleHint = `${names[id]}. ${action} ${objectDestinations[locale][id]}.`;
    });
    hostRef.current?.querySelector('canvas')?.setAttribute('aria-label', locale === 'es' ? 'Habitación isométrica de Sol, con escritorio, librería y objetos interactivos.' : "Sol's isometric room, with a desk, bookshelf, and interactive objects.");
  }, [locale, activeObjectIds]);

  return <div id="room-exploration" tabIndex={-1} role="region" aria-label={locale === 'es' ? 'Objetos de la habitación' : 'Room objects'} className="room-host room-sky" aria-busy={isLoading} inert={inert}>
    <div ref={hostRef} className="room-canvas" />
    {!isLoading && !hasNavigated && !inert && <p className="room-drag-hint" data-can-pan={cameraCanMove} role="status">
      <span className="room-drag-hint__icon" aria-hidden="true">{cameraCanMove ? '↔' : '✦'}</span>
      <span className="room-drag-hint__mouse">{locale === 'es' ? 'Arrastra para explorar' : 'Drag to explore'}</span>
      <span className="room-drag-hint__touch">{locale === 'es' ? (cameraCanMove ? 'Arrastra · Mantén pulsado para ver' : 'Mantén pulsado para descubrir') : (cameraCanMove ? 'Drag · Hold to discover' : 'Hold to discover')}</span>
    </p>}
    {objectHint && !inert && <div className="room-object-hint" data-below={objectHint.below} style={{ left: objectHint.x, top: objectHint.y, '--hint-anchor-offset': `${objectHint.anchorOffset}px` } as CSSProperties} aria-hidden="true">
      <InterfaceIcon name={objectHint.id} />{objectDestinations[locale][objectHint.id]}
    </div>}
    {status && <p className={`room-status${isLoading ? ' room-status--loading' : ''}`} role={isLoading ? 'status' : 'alert'}><span>{status}</span></p>}
  </div>;
}
