import Matter from "matter-js";
const { Engine, Bodies, Body, Composite, Sleeping } = Matter;
const STEP = 1000 / 60;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/** A small, bounded toy box. No canvas, drag constraint or document-level input. */
export function createIllustrationPhysics(items, initialWidth, initialHeight) {
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 1.1;
  let width = initialWidth;
  let height = initialHeight;
  let elapsed = 0;
  let walls = [];
  const entries = items.map((item, index) => ({
    item,
    index,
    body: null,
    size: 0,
  }));
  const sizeFor = (item) => (width < 500 ? 43 : 64) * item.scale;
  function bounds() {
    Composite.remove(engine.world, walls);
    walls = [
      Bodies.rectangle(width / 2, height + 28, width + 160, 80, {
        isStatic: true,
      }),
      Bodies.rectangle(-28, height / 2 - 200, 80, height + 600, {
        isStatic: true,
      }),
      Bodies.rectangle(width + 28, height / 2 - 200, 80, height + 600, {
        isStatic: true,
      }),
      Bodies.rectangle(width / 2, -440, width, 80, { isStatic: true }),
    ];
    Composite.add(engine.world, walls);
  }
  bounds();
  function spawn(entry) {
    const { item, index } = entry;
    const size = sizeFor(item);
    // A shuffled distribution prevents identical illustrations landing in columns.
    const x = size + ((index * 0.61803398875 + 0.13) % 1) * (width - size * 2);
    const y = -size - (index % 3) * 47;
    const options = {
      restitution: 0.48,
      friction: 0.5,
      frictionStatic: 0.8,
      frictionAir: 0.018,
      density: 0.0015,
      sleepThreshold: 65,
      angle: ((((index * 37) % 90) - 45) * Math.PI) / 180,
    };
    const body = item.round
      ? Bodies.circle(x, y, size / 2, options)
      : Bodies.rectangle(x, y, size * 0.94, size * 0.94, {
          ...options,
          chamfer: { radius: size * 0.12 },
        });
    Body.setAngularVelocity(body, ((index % 5) - 2) * 0.025);
    Body.setVelocity(body, { x: ((index % 3) - 1) * 1.1, y: 0 });
    entry.body = body;
    entry.size = size;
    Composite.add(engine.world, body);
  }
  return {
    entries,
    step(delta = STEP) {
      elapsed += Math.min(delta, STEP);
      entries.forEach((entry) => {
        if (!entry.body && elapsed >= entry.index * 45) spawn(entry);
      });
      Engine.update(engine, Math.min(delta, STEP));
    },
    get resting() {
      return entries.every((entry) => entry.body?.isSleeping);
    },
    nudge(x, y, dx, dy) {
      if (Math.hypot(dx, dy) < 0.2) return false;
      let hit = false;
      for (const entry of entries) {
        const body = entry.body;
        if (!body) continue;
        const vx = body.position.x - x;
        const vy = body.position.y - y;
        const distance = Math.hypot(vx, vy);
        const radius = entry.size / 2 + 42;
        if (distance > radius) continue;
        const strength = 1 - distance / radius;
        Sleeping.set(body, false);
        Body.setVelocity(body, {
          x: clamp(
            body.velocity.x +
              (dx * 0.4 + (vx / Math.max(distance, 1)) * 3) * strength,
            -16,
            16,
          ),
          y: clamp(
            body.velocity.y +
              Math.min(
                -4,
                dy * 0.35 - Math.min(10, Math.hypot(dx, dy) * 0.32 + 3),
              ) *
                strength,
            -16,
            3,
          ),
        });
        Body.setAngularVelocity(
          body,
          clamp(body.angularVelocity + dx * 0.003 * strength, -0.18, 0.18),
        );
        hit = true;
      }
      return hit;
    },
    resize(nextWidth, nextHeight) {
      const oldWidth = width;
      const oldHeight = height;
      width = nextWidth;
      height = nextHeight;
      bounds();
      for (const entry of entries) {
        if (!entry.body) continue;
        const nextSize = sizeFor(entry.item);
        Body.scale(entry.body, nextSize / entry.size, nextSize / entry.size);
        entry.size = nextSize;
        Body.setPosition(entry.body, {
          x: clamp(
            (entry.body.position.x / oldWidth) * width,
            nextSize,
            width - nextSize,
          ),
          y: clamp(
            entry.body.position.y + height - oldHeight,
            nextSize,
            height - nextSize,
          ),
        });
        Sleeping.set(entry.body, false);
      }
    },
    destroy() {
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    },
  };
}
