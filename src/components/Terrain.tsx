"use client";

import { useEffect, useRef, useState } from "react";

// A contour-line landscape. Three.js is loaded only after the page is idle,
// so it never delays first paint. With reduced motion or no WebGL, the
// static SVG underneath stays visible instead.
export function Terrain() {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Skip WebGL when there's no GPU: software renderers make it slow.
    const probe = document.createElement("canvas");
    const gl = (probe.getContext("webgl2") || probe.getContext("webgl")) as WebGLRenderingContext | null;
    if (reduce || !gl) return;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    if (/swiftshader|llvmpipe|software|basic render/i.test(gpu)) return;

    let stop = () => {};
    let cancelled = false;
    const start = async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

      // Height field: layered smooth noise, rebuilt each frame from time.
      const N = 160;
      const SIZE = 24;
      const geo = new THREE.PlaneGeometry(SIZE, SIZE, N, N);
      geo.rotateX(-Math.PI / 2);

      // Contour lines come from a shader: bands where height crosses fixed levels.
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        extensions: { derivatives: true } as never,
        uniforms: {
          uTime: { value: 0 },
          uRelief: { value: 1 },
          uLine: { value: new THREE.Color("#1f7a5c") },
          uMajor: { value: new THREE.Color("#14213d") },
        },
        vertexShader: `
          uniform float uTime; uniform float uRelief;
          varying float vH; varying float vDepth;
          float height(vec2 p, float t){
            return 0.9 * sin(p.x * 0.55 + t * 0.12) * cos(p.y * 0.45 - t * 0.08)
                 + 0.45 * sin(p.x * 1.3 - p.y * 0.9 + t * 0.2)
                 + 0.22 * cos(p.x * 2.4 + p.y * 2.1 - t * 0.15)
                 + 0.6 * exp(-(pow(p.x - 1.5, 2.0) + pow(p.y + 0.5, 2.0)) / 6.0);
          }
          void main(){
            float h = height(position.xz, uTime);
            vH = h;
            vec3 p = vec3(position.x, h * uRelief, position.z);
            vec4 mv = modelViewMatrix * vec4(p,1.0);
            vDepth = -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 uLine; uniform vec3 uMajor;
          varying float vH; varying float vDepth;
          void main(){
            float h = vH * 6.0;
            float f = abs(fract(h - 0.5) - 0.5) / fwidth(h);
            float line = 1.0 - min(f, 1.0);
            float hm = vH * 1.2;
            float fm = abs(fract(hm - 0.5) - 0.5) / fwidth(hm);
            float major = 1.0 - min(fm / 1.4, 1.0);
            float fade = smoothstep(22.0, 8.0, vDepth);
            vec3 col = mix(uLine, uMajor, major);
            float a = max(line * 0.85, major) * fade;
            if (a < 0.02) discard;
            gl_FragColor = vec4(col, a);
          }`,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let scroll = 0;
      const onScroll = () => {
        scroll = Math.min(window.scrollY / window.innerHeight, 1.5);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      let raf = 0;
      const t0 = performance.now();
      let last = 0;
      const frame = (now = 0) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden || now - last < 32) return;
        last = now;
        const t = (performance.now() - t0) / 1000;
        mat.uniforms.uTime.value = t;
        // Scrolling tips the land toward you and drifts it sideways.
        const tilt = 0.55 + scroll * 0.35;
        camera.position.set(Math.sin(t * 0.03) * 1.2 + scroll * 1.5, 7.2 - scroll * 2.2, 8.5 - scroll * 1.5);
        camera.lookAt(0, -0.4 - scroll * 0.6, 0);
        mesh.rotation.y = t * 0.015 + scroll * 0.4;
        mat.uniforms.uRelief.value = tilt * 1.5;
        renderer.render(scene, camera);
      };
      frame();
      setLive(true);

      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const idle = (cb: () => void) => {
      const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 1200 });
      else setTimeout(cb, 300);
    };
    idle(() => void start());

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <div ref={host} className="terrain" data-live={live} aria-hidden="true">
      <svg className="terrain-still" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${70 + i * 17} C 120 ${40 + i * 17 + (i % 3) * 9}, 260 ${110 + i * 15}, 380 ${60 + i * 18} S 560 ${90 + i * 16}, 640 ${60 + i * 17}`}
            fill="none"
            stroke={i % 5 === 0 ? "#14213d" : "#1f7a5c"}
            strokeWidth={i % 5 === 0 ? 1.4 : 0.8}
            opacity={0.25 + (i / 14) * 0.6}
          />
        ))}
      </svg>
    </div>
  );
}
