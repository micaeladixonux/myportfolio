import { useEffect, useRef } from "react";
import styles from "./TaskIllustrations.module.scss";

// Original Figma SVGs, unchanged. Composite layers retain their native geometry.
const artwork = [
  {
    name: "Sparkles",
    file: "sparkles",
    w: 181,
    h: 181,
    x: 2,
    y: 52,
    angle: -12,
  },
  {
    name: "Crystal ball",
    file: "crystal-ball",
    w: 158,
    h: 195,
    x: 18,
    y: 17,
    angle: 9,
  },
  { name: "Image", file: "image", w: 181, h: 181, x: 34, y: 61, angle: -13 },
  {
    name: "Stickers",
    file: "stickers",
    w: 198,
    h: 180,
    x: 50,
    y: 10,
    angle: 10,
  },
  { name: "Text", file: "text", w: 181, h: 181, x: 66, y: 64, angle: 12 },
  {
    name: "Megaphone",
    file: "megaphone",
    w: 180,
    h: 168,
    x: 83,
    y: 14,
    angle: -12,
  },
  { name: "Video", file: "video", w: 181, h: 181, x: 98, y: 65, angle: 9 },
];
const layers: Record<string, [string, number, number, boolean?][]> = {
  stickers: [
    ["imgGroup", 8.79, 0.01],
    ["imgVector", 36.99, 41.49, true],
    ["imgVector1", 40.86, 37.79],
    ["imgVector2", 45.39, 42.79],
    ["imgGroup1", 69.08, 9.66],
    ["imgGroup2", 0, 49.78],
  ],
  megaphone: [
    ["imgGroup", -2.1, 10.39],
    ["imgVector", 77.47, 12.11],
    ["imgVector1", 68.01, 0],
    ["imgVector2", 82.15, 32.36],
    ["imgVector3", 6.18, 67.66, true],
    ["imgVector4", 19.54, 43.98, true],
    ["imgVector5", 51.84, 35.81, true],
  ],
};
// Three of each original illustration, with a little variation in size.
const pieces = Array.from({ length: 21 }, (_, index) => ({
  ...artwork[index % artwork.length],
  scale: [0.92, 1.14, 1, 0.84, 1.08][index % 5],
  round: ["sparkles", "crystal-ball"].includes(
    artwork[index % artwork.length].file,
  ),
}));

export default function TaskIllustrations() {
  const space = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = space.current;
    if (!element) return;
    const nodes = Array.from(element.children) as HTMLElement[];
    const pointerSurface =
      element.closest<HTMLElement>("[data-scheduler-space]") || element;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let frame = 0;
    let lastTime = 0;
    let accumulator = 0;
    let scene:
      | ReturnType<
          typeof import("./illustrationPhysics").createIllustrationPhysics
        >
      | undefined;
    let lastPointer: { x: number; y: number; time: number } | null = null;
    let loadVersion = 0;
    let inView = true;
    const paint = () =>
      scene?.entries.forEach(({ body, size }, index) => {
        if (!body) return;
        const node = nodes[index];
        node.style.width = `${size}px`;
        node.style.height = `${size}px`;
        node.style.setProperty(
          "--piece-scale",
          String(size / Math.max(pieces[index].w, pieces[index].h)),
        );
        node.style.transform = `translate(${body.position.x - size / 2}px, ${body.position.y - size / 2}px) rotate(${body.angle}rad)`;
        node.style.opacity = "1";
      });
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      accumulator = 0;
    };
    const animate = (time: number) => {
      frame = 0;
      if (
        !scene ||
        disposed ||
        preference.matches ||
        document.hidden ||
        !inView
      )
        return;
      accumulator += lastTime ? Math.min(time - lastTime, 50) : 1000 / 60;
      lastTime = time;
      while (accumulator >= 1000 / 60) {
        scene.step();
        accumulator -= 1000 / 60;
      }
      paint();
      if (!scene.resting) frame = requestAnimationFrame(animate);
      else {
        lastTime = 0;
        accumulator = 0;
      }
    };
    const start = () => {
      if (
        !frame &&
        scene &&
        !disposed &&
        !preference.matches &&
        !document.hidden &&
        inView
      )
        frame = requestAnimationFrame(animate);
    };
    const staticLayout = () => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      const cell = width < 500 ? 55 : 82;
      const columns = Math.max(1, Math.floor(width / cell));
      const rowHeight = Math.min(
        cell,
        height / Math.ceil(nodes.length / columns),
      );
      const baseSize = Math.min(width < 500 ? 43 : 64, rowHeight * 0.6);
      nodes.forEach((node, index) => {
        const size = baseSize * pieces[index].scale;
        const column = index % columns;
        const row = Math.floor(index / columns);
        node.style.width = `${size}px`;
        node.style.height = `${size}px`;
        node.style.setProperty(
          "--piece-scale",
          String(size / Math.max(pieces[index].w, pieces[index].h)),
        );
        node.style.transform = `translate(${((column + 0.5) * width) / columns - size / 2}px, ${height - (row + 0.5) * rowHeight - size / 2}px) rotate(${pieces[index].angle}deg)`;
        node.style.opacity = "1";
      });
    };
    const configure = async () => {
      const version = ++loadVersion;
      stop();
      scene?.destroy();
      scene = undefined;
      if (preference.matches) {
        staticLayout();
        return;
      }
      nodes.forEach((node) => {
        node.style.opacity = "0";
      });
      try {
        const { createIllustrationPhysics } = await import(
          "./illustrationPhysics"
        );
        if (disposed || version !== loadVersion) return;
        scene = createIllustrationPhysics(
          pieces,
          element.clientWidth,
          element.clientHeight,
        );
        start();
      } catch {
        if (!disposed && version === loadVersion) staticLayout();
      }
    };
    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !scene || preference.matches) return;
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      // Cap stale/large deltas so re-entering the area cannot launch the pile.
      const previous =
        lastPointer && event.timeStamp - lastPointer.time < 150
          ? lastPointer
          : { x: x - 2, y: y + 2 };
      const dx = Math.max(-28, Math.min(28, x - previous.x));
      const dy = Math.max(-28, Math.min(28, y - previous.y));
      if (scene.nudge(x, y, dx, dy)) start();
      lastPointer = { x, y, time: event.timeStamp };
    };
    const leave = () => {
      lastPointer = null;
    };
    const visibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const resize = new ResizeObserver(() => {
      if (preference.matches) staticLayout();
      else if (scene) {
        scene.resize(element.clientWidth, element.clientHeight);
        paint();
        start();
      }
    });
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    resize.observe(element);
    intersection.observe(element);
    pointerSurface.addEventListener("pointermove", pointerMove);
    pointerSurface.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    preference.addEventListener("change", configure);
    configure();
    return () => {
      disposed = true;
      ++loadVersion;
      stop();
      scene?.destroy();
      resize.disconnect();
      intersection.disconnect();
      pointerSurface.removeEventListener("pointermove", pointerMove);
      pointerSurface.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      preference.removeEventListener("change", configure);
    };
  }, []);
  return (
    <div className={styles.playground} aria-hidden="true">
      <div className={styles.space} ref={space}>
        {pieces.map((art, index) => (
          <span
            key={index}
            className={styles.illustration}
            data-illustration={art.file}
          >
            <span
              className={styles.art}
              style={{
                width: art.w,
                height: art.h,
                transform: "translate(-50%, -50%) scale(var(--piece-scale))",
              }}
            >
              {(layers[art.file] || [["imgLayer1", 0, 0]]).map(
                ([file, x, y, multiply]) => (
                  <img
                    key={file}
                    src={`/assets/scheduler-illustrations/${art.file}-${file}.svg`}
                    alt=""
                    draggable={false}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      mixBlendMode: multiply ? "multiply" : undefined,
                    }}
                  />
                ),
              )}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
