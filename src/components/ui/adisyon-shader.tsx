import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

/*
 * Shader recipe and preset reproduced from yaoztorun/adisyon-shader.
 * The unused editor controls from the showcase are intentionally omitted.
 */
const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[4];
uniform vec4 u_scene;
uniform vec4 u_shape;
uniform vec4 u_surface;
uniform vec4 u_finish;
uniform vec4 u_transform;
uniform vec2 u_offset;

#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_warp u_shape.z
#define u_detail u_shape.w
#define u_contrast u_surface.x
#define u_saturation u_surface.y
#define u_vignette u_finish.x
#define u_blur u_finish.y
#define u_grain u_finish.z
#define u_seed u_transform.x
#define u_rotate u_transform.y
#define u_drift u_transform.z

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

vec3 palette(float x) {
  float f = clamp(x, 0.0, 1.0) * 3.0;
  vec3 color = u_colors[0];
  color = mix(color, u_colors[1], smoothstep(0.0, 1.0, clamp(f, 0.0, 1.0)));
  color = mix(color, u_colors[2], smoothstep(0.0, 1.0, clamp(f - 1.0, 0.0, 1.0)));
  color = mix(color, u_colors[3], smoothstep(0.0, 1.0, clamp(f - 2.0, 0.0, 1.0)));
  return color;
}

vec3 shade(vec2 uv, vec2 p, float time) {
  float y = uv.y
    + sin(uv.x * (3.0 + u_intensity * 9.0) + time * 0.8) * 0.08
    + (fbm(p * 2.0 + time * 0.1) - 0.5) * u_intensity * 0.6;
  return palette(y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 screenUv = uv;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy)
    / min(u_resolution.x, u_resolution.y);

  p *= u_scale;
  float cr = cos(u_rotate);
  float sr = sin(u_rotate);
  p = mat2(cr, -sr, sr, cr) * p;
  p += u_offset;
  p += u_drift * vec2(sin(u_time * 0.31), cos(u_time * 0.23));
  p += u_warp * (vec2(
    fbm(p * u_detail + u_seed),
    fbm(p * u_detail + vec2(5.2, 1.3))
  ) - 0.5);

  float pe = u_blur * u_scale;
  vec2 uvE = vec2(u_blur) * min(u_resolution.x, u_resolution.y) / u_resolution.xy;
  vec3 color = shade(uv, p, u_time) * 0.36;
  color += shade(uv + vec2(uvE.x, 0.0), p + vec2(pe, 0.0), u_time) * 0.16;
  color += shade(uv - vec2(uvE.x, 0.0), p - vec2(pe, 0.0), u_time) * 0.16;
  color += shade(uv + vec2(0.0, uvE.y), p + vec2(0.0, pe), u_time) * 0.16;
  color += shade(uv - vec2(0.0, uvE.y), p - vec2(0.0, pe), u_time) * 0.16;

  color = (color - 0.5) * u_contrast + 0.5;
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(vec3(luma), color, u_saturation);
  float distanceFromCenter = length(screenUv - 0.5) * 1.41421356;
  color *= 1.0 - u_vignette * smoothstep(0.35, 1.0, distanceFromCenter);
  color += (grainHash(gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;

const LIGHT_COLORS = new Float32Array([
  0.0117647, 0.1098039, 0.1490196,
  0.1058824, 0.4235294, 0.6588235,
  0.3529412, 0.8235294, 0.9568627,
  0.9176471, 0.9764706, 1,
]);

// Deep obsidian -> midnight navy-teal -> luminous cyan-aqua for dark mode hero/footer
const DARK_COLORS = new Float32Array([
  0.0078, 0.0196, 0.0392,
  0.0235, 0.1137, 0.1725,
  0.0471, 0.3686, 0.4784,
  0.1333, 0.8275, 0.9333,
]);

interface ShaderBackgroundProps {
  className?: string;
  /** When false, WebGL only initializes in light theme (e.g., when dark mode uses a video background). */
  enableInDark?: boolean;
}

export const ShaderBackground: React.FC<ShaderBackgroundProps> = ({
  className = '',
  enableInDark = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposeGl: (() => void) | null = null;
    const shouldRun = () => enableInDark || document.documentElement.dataset.theme === 'light';

    const initGl = () => {
      if (disposeGl) return;

      const gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
      if (!gl) return;

      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vertex = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const program = gl.createProgram();
      if (!vertex || !fragment || !program) return;

      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return;
      }
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

      const position = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const locations = {
        colors: gl.getUniformLocation(program, 'u_colors'),
        scene: gl.getUniformLocation(program, 'u_scene'),
        shape: gl.getUniformLocation(program, 'u_shape'),
        surface: gl.getUniformLocation(program, 'u_surface'),
        finish: gl.getUniformLocation(program, 'u_finish'),
        transform: gl.getUniformLocation(program, 'u_transform'),
        offset: gl.getUniformLocation(program, 'u_offset'),
      };

      const applyThemeUniforms = () => {
        const isLight = document.documentElement.dataset.theme === 'light';
        gl.uniform3fv(locations.colors, isLight ? LIGHT_COLORS : DARK_COLORS);
        gl.uniform4f(locations.shape, 2, 0.54, isLight ? 0.042 : 0.065, 1.536);
        gl.uniform4f(locations.surface, isLight ? 1.158 : 1.18, isLight ? 1 : 1.05, 0, 0);
        gl.uniform4f(locations.finish, isLight ? 0.21 : 0.34, 0.002, isLight ? 0.101 : 0.06, 0);
        gl.uniform4f(locations.transform, 4012, 5.6549, isLight ? 0.116 : 0.18, 0);
        gl.uniform2f(locations.offset, isLight ? 0.11 : 0.08, isLight ? -0.19 : -0.12);
      };

      let frame = 0;
      let visible = true;
      let pageVisible = !document.hidden;
      const startedAt = performance.now();
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let lastDraw = 0;
      const minFrameGap = 1000 / 30; // Smooth 30fps soft gradient keeps GPU usage low

      const drawFrame = (elapsed: number) => {
        if (!canvas.width || !canvas.height) return;
        gl.uniform4f(locations.scene, canvas.width, canvas.height, elapsed, 4);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
        const width = Math.max(1, Math.round(rect.width * ratio));
        const height = Math.max(1, Math.round(rect.height * ratio));
        // Soft shader gradients stay crisp at ~650k pixels and run 3x faster
        const scale = Math.min(1, Math.sqrt(650_000 / Math.max(1, width * height)));
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const render = (now: number) => {
        if (!visible || !pageVisible || !shouldRun()) {
          frame = 0;
          return;
        }
        if (reducedMotion || now - lastDraw >= minFrameGap) {
          lastDraw = now;
          const elapsed = reducedMotion ? 0 : ((now - startedAt) / 1000) * -0.727;
          drawFrame(elapsed);
        }
        if (!reducedMotion) frame = requestAnimationFrame(render);
      };

      const startLoop = () => {
        if (!frame && visible && pageVisible && shouldRun()) {
          resize();
          drawFrame(reducedMotion ? 0 : ((performance.now() - startedAt) / 1000) * -0.727);
          if (!reducedMotion) frame = requestAnimationFrame(render);
        }
      };

      const stopLoop = () => {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      };

      const resizeObserver = new ResizeObserver(() => {
        resize();
        if (reducedMotion && visible && pageVisible && shouldRun()) drawFrame(0);
      });
      resizeObserver.observe(canvas);

      const intersectionObserver = new IntersectionObserver(([entry]) => {
        visible = entry?.isIntersecting ?? true;
        if (visible) startLoop();
        else stopLoop();
      });
      intersectionObserver.observe(canvas);

      const handleVisibility = () => {
        pageVisible = !document.hidden;
        if (pageVisible) startLoop();
        else stopLoop();
      };
      document.addEventListener('visibilitychange', handleVisibility);

      applyThemeUniforms();
      resize();
      startLoop();

      disposeGl = () => {
        stopLoop();
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        document.removeEventListener('visibilitychange', handleVisibility);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        disposeGl = null;
      };
    };

    const syncTheme = () => {
      if (shouldRun()) {
        if (!disposeGl) initGl();
        else {
          // Force uniform update by recreating cleanly only if theme flipped
          disposeGl();
          initGl();
        }
      } else {
        disposeGl?.();
      }
    };

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (shouldRun()) initGl();

    return () => {
      themeObserver.disconnect();
      disposeGl?.();
    };
  }, [enableInDark]);

  return <canvas ref={canvasRef} className={`adisyon-shader ${className}`} aria-hidden="true" />;
};
