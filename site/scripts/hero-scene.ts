import {
  AmbientLight,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Quaternion,
  Scene,
  Vector3,
  SphereGeometry,
  TorusGeometry,
  CylinderGeometry,
  WebGLRenderer,
  type BufferGeometry,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type SceneVariant = "hero" | "audit" | "codebase" | "landing" | "deck";

export interface SceneOptions {
  variant: SceneVariant;
  interactive: boolean;
  animate: boolean;
}

const INDIGO = "#0f0f10";
const LAVENDER = "#c9c9cc";
const PAPER = "#f6f6f6";
const INK = "#4a4a4d";

const material = (color: string, extra: Partial<MeshPhysicalMaterial> = {}) =>
  new MeshPhysicalMaterial({
    color: new Color(color),
    roughness: 0.32,
    metalness: 0.05,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    ...extra,
  });

const slab = (w: number, h: number, d: number, color: string, r = 0.12) => {
  const geometry: BufferGeometry = new RoundedBoxGeometry(w, h, d, 6, r);
  return new Mesh(geometry, material(color));
};

function buildHero(): Group {
  const group = new Group();
  const specs: Array<[string, number, number, number]> = [
    [INK, -1.5, -1.15, -0.9],
    [LAVENDER, -0.5, -0.4, -0.3],
    [PAPER, 0.5, 0.35, 0.3],
    [INDIGO, 1.5, 1.1, 0.9],
  ];
  specs.forEach(([color, x, y, z], index) => {
    const card = slab(2.6, 1.7, 0.18, color, 0.16);
    card.position.set(x, y, z);
    card.rotation.set(-0.12 * index, 0.1, 0.04 * index);
    card.userData.float = 0.06 + index * 0.015;
    card.userData.phase = index * 1.3;
    const bar = slab(1.1, 0.12, 0.05, color === PAPER ? INDIGO : PAPER, 0.04);
    bar.position.set(-0.55, 0.45, 0.12);
    card.add(bar);
    const line = slab(
      1.7,
      0.08,
      0.05,
      color === PAPER ? LAVENDER : PAPER,
      0.03,
    );
    line.position.set(-0.25, 0.15, 0.12);
    card.add(line);
    group.add(card);
  });
  const orb = new Mesh(new SphereGeometry(0.28, 48, 48), material(INDIGO));
  orb.position.set(-1.9, 1.15, 0.9);
  orb.userData.float = 0.1;
  orb.userData.phase = 2;
  group.add(orb);
  const small = new Mesh(new SphereGeometry(0.16, 32, 32), material(PAPER));
  small.position.set(2.0, -1.2, 1.0);
  small.userData.float = 0.08;
  small.userData.phase = 4;
  group.add(small);
  group.rotation.set(0.18, -0.42, 0);
  return group;
}

function buildAudit(): Group {
  const group = new Group();
  const ring = new Mesh(new TorusGeometry(0.85, 0.2, 48, 96), material(INDIGO));
  ring.position.set(-0.2, 0.2, 0);
  const lens = new Mesh(
    new SphereGeometry(0.72, 48, 48),
    material(LAVENDER, { transmission: 0.6, roughness: 0.1, thickness: 0.6 }),
  );
  lens.scale.z = 0.35;
  lens.position.copy(ring.position);
  const handle = new Mesh(
    new CylinderGeometry(0.18, 0.18, 1.2, 32),
    material(INK),
  );
  handle.position.set(0.85, -0.75, 0);
  handle.rotation.z = Math.PI / 4;
  group.add(ring, lens, handle);
  group.rotation.set(0.15, -0.35, 0);
  return group;
}

function buildCodebase(): Group {
  const group = new Group();
  const nodes: Array<[number, number, number, string]> = [
    [0, 0.95, 0, INDIGO],
    [-0.95, -0.35, 0.1, PAPER],
    [0.95, -0.35, -0.1, LAVENDER],
    [0, -1.15, 0.2, INK],
  ];
  nodes.forEach(([x, y, z, color]) => {
    const cube = slab(0.8, 0.8, 0.8, color, 0.18);
    cube.position.set(x, y, z);
    group.add(cube);
  });
  const link = (from: number, to: number) => {
    const start = new Vector3(nodes[from][0], nodes[from][1], nodes[from][2]);
    const end = new Vector3(nodes[to][0], nodes[to][1], nodes[to][2]);
    const length = start.distanceTo(end);
    const piece = new Mesh(
      new CylinderGeometry(0.06, 0.06, length, 16),
      material(INDIGO),
    );
    piece.position.copy(start).add(end).multiplyScalar(0.5);
    piece.quaternion.copy(
      new Quaternion().setFromUnitVectors(
        new Vector3(0, 1, 0),
        end.clone().sub(start).normalize(),
      ),
    );
    group.add(piece);
  };
  link(0, 1);
  link(0, 2);
  link(1, 3);
  link(2, 3);
  group.rotation.set(0.25, -0.5, 0);
  return group;
}

function buildLanding(): Group {
  const group = new Group();
  const frame = slab(2.8, 1.9, 0.18, PAPER, 0.18);
  const top = slab(2.8, 0.34, 0.2, INK, 0.1);
  top.position.set(0, 0.78, 0.02);
  const hero = slab(1.5, 0.7, 0.1, INDIGO, 0.1);
  hero.position.set(-0.5, 0.1, 0.12);
  const side = slab(0.7, 0.7, 0.1, LAVENDER, 0.1);
  side.position.set(0.7, 0.1, 0.12);
  const row = slab(2.3, 0.2, 0.08, LAVENDER, 0.06);
  row.position.set(0, -0.55, 0.12);
  group.add(frame, top, hero, side, row);
  group.rotation.set(0.15, -0.4, 0);
  return group;
}

function buildDeck(): Group {
  const group = new Group();
  const colors = [LAVENDER, PAPER, INDIGO];
  colors.forEach((color, index) => {
    const card = slab(2.3, 1.45, 0.14, color, 0.14);
    card.position.set(-0.4 + index * 0.4, -0.45 + index * 0.4, index * 0.35);
    card.rotation.z = 0.03 * index;
    group.add(card);
  });
  group.rotation.set(0.1, -0.4, 0);
  return group;
}

const builders: Record<SceneVariant, () => Group> = {
  hero: buildHero,
  audit: buildAudit,
  codebase: buildCodebase,
  landing: buildLanding,
  deck: buildDeck,
};

export function mountScene(canvas: HTMLCanvasElement, options: SceneOptions) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new AmbientLight(0xffffff, 0.5));
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 5);
  scene.add(key);

  const subject = builders[options.variant]();
  scene.add(subject);
  const baseX = subject.rotation.x;
  const baseY = subject.rotation.y;

  const camera = new PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, options.variant === "hero" ? 9.5 : 6.6);

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  let targetX = 0;
  let targetY = 0;
  const onMove = (event: PointerEvent) => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 0.5;
    targetY = (event.clientY / window.innerHeight - 0.5) * 0.35;
  };
  if (options.interactive)
    window.addEventListener("pointermove", onMove, { passive: true });

  const render = (time: number) => {
    const t = time / 1000;
    if (options.animate) {
      subject.rotation.y += (baseY + targetX - subject.rotation.y) * 0.05;
      subject.rotation.x += (baseX + targetY - subject.rotation.x) * 0.05;
      subject.children.forEach((child) => {
        const amount = child.userData.float as number | undefined;
        if (amount)
          child.position.y +=
            Math.sin(t * 1.1 + (child.userData.phase as number)) *
            amount *
            0.01;
      });
    }
    renderer.render(scene, camera);
  };

  let frame = 0;
  let visible = true;
  const loop = (time: number) => {
    frame = 0;
    render(time);
    if (options.animate && visible && !document.hidden)
      frame = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  });
  io.observe(canvas);
  document.addEventListener(
    "visibilitychange",
    () => !document.hidden && start(),
  );
  render(0);
  if (options.animate) start();

  return {
    ready: () => {
      render(0);
    },
    dispose: () => {
      observer.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      renderer.dispose();
    },
  };
}
