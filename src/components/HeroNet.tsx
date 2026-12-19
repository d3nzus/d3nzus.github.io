import { useEffect, useRef } from "react";
import type NET from "vanta/src/vanta.net.js";

export default function HeroNet() {
  const background = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let effect: ReturnType<typeof NET> | undefined;

    async function update() {
      if (motion.matches) {
        effect?.destroy();
        effect = undefined;
        return;
      }

      try {
        const [THREE, { default: net }] = await Promise.all([
          import("../lib/netThree"),
          import("vanta/src/vanta.net.js"),
        ]);
        if (disposed || motion.matches || effect || !background.current) return;

        effect = net({
          el: background.current,
          THREE,
          backgroundAlpha: 1,
          backgroundColor: 0x1c1c1d,
          color: 0xff9d38,
          gyroControls: false,
          maxDistance: 20,
          minHeight: 200,
          minWidth: 200,
          mouseControls: true,
          points: 10,
          scale: 1,
          scaleMobile: 1,
          showDots: true,
          spacing: 15,
          touchControls: true,
        });
      } catch {
        // Keep the CSS backdrop if WebGL or the animation modules are unavailable.
      }
    }

    void update();
    motion.addEventListener("change", update);
    return () => {
      disposed = true;
      motion.removeEventListener("change", update);
      effect?.destroy();
    };
  }, []);

  return <div ref={background} className="hero-net" aria-hidden="true" />;
}
