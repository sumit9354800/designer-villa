'use client';

import {useEffect, useRef} from 'react';

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

/** A lit sheet of silk: folds, sheen, and a woven gold border that bends with the cloth. */
const FRAGMENT = `
precision highp float;
uniform vec2 size; uniform float time; uniform vec3 from; uniform vec3 to; uniform float mixer; uniform vec2 pointer;

vec2 lay(vec2 p){ float c=cos(.42), s=sin(.42); return mat2(c,s,-s,c)*p; }

float cloth(vec2 p){
  vec2 q=lay(p);
  float x=q.x*2.5+sin(q.y*1.25+time*.22)*.62+sin(q.y*2.6-time*.17+q.x*1.3)*.24;
  float h=sin(x*1.8)*.5+sin(x*3.3+q.y*.9+time*.16)*.22+sin(x*6.4-q.y*1.8-time*.1)*.075;
  float d=length(p-pointer);
  return h+.3*exp(-d*d*7.)*sin(d*9.-time*1.6);
}

float tri(float x){ return abs(fract(x)-.5)*2.; }

void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 p=(gl_FragCoord.xy-.5*size)/min(size.y,size.x*1.25)*2.;
  float e=.012, h=cloth(p);
  vec3 n=normalize(vec3(h-cloth(p+vec2(e,0.)),h-cloth(p+vec2(0.,e)),e*3.4));
  vec3 l=normalize(vec3(-.45,.55,.72));
  float lit=max(dot(n,l),0.);
  float shine=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),26.);

  float sweep=smoothstep(0.,1.,mixer*1.7-uv.x*.6+h*.06);
  vec3 base=mix(from,to,clamp(sweep,0.,1.));
  vec3 col=base*(.22+1.12*lit)+mix(base,vec3(1.),.45)*shine*.42;

  // Zari border, drawn in the cloth's own coordinates
  vec2 q=lay(p); float v=(q.y+h*.05-1.08)/.3; float u=q.x*5.8+h*.35;
  if(v>-.25&&v<1.){
    float aa=.05;
    float g=smoothstep(aa,-aa,v+.02-(-tri(u*2.)*.2));            // temple edge
    g=(1.-g)*smoothstep(.08,.04,v);
    g=max(g,smoothstep(.02,.0,abs(v-.12)-.025));
    g=max(g,smoothstep(.02,.0,abs(v-.88)-.03));
    vec2 c=vec2(fract(u)-.5,(v-.5)*1.05);
    float dia=abs(c.x)*1.15+abs(c.y);
    g=max(g,smoothstep(.03,.0,abs(dia-.31)-.028));
    g=max(g,smoothstep(.03,.0,dia-.13));
    vec2 k=vec2(fract(u+.5)-.5,(v-.5));
    g=max(g,smoothstep(.03,.0,abs(k.x)*1.6+abs(abs(k.y)-.16)-.075));
    vec3 gold=vec3(.80,.60,.28)*(.3+1.05*lit)+vec3(1.,.86,.58)*shine*.9;
    col=mix(col,gold,clamp(g,0.,1.)*.92);
  }
  gl_FragColor=vec4(col,1.);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Decorative. Without WebGL the flat silk colour behind it still shows. */
export function SilkCanvas({color}: {color: string}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(color);
  const wake = useRef(() => {});

  useEffect(() => {
    target.current = color;
    wake.current();
  }, [color]);

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext('webgl', {antialias: false, powerPreference: 'low-power'});
    if (!el || !gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = {size: at('size'), time: at('time'), from: at('from'), to: at('to'), mixer: at('mixer'), pointer: at('pointer')};

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let shown = target.current;
    let next = target.current;
    let changedAt = -1e4;
    let visible = true;
    let frame = 0;
    let last = 0;
    const aim = [9, 9];
    const at2 = [9, 9];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      el.width = Math.max(1, Math.round(el.clientWidth * ratio));
      el.height = Math.max(1, Math.round(el.clientHeight * ratio));
      gl.viewport(0, 0, el.width, el.height);
    };

    const draw = (now: number) => {
      if (target.current !== next) {
        shown = next;
        next = target.current;
        changedAt = now;
      }
      const mixer = still ? 1 : Math.min(1, (now - changedAt) / 1100);
      at2[0] += (aim[0] - at2[0]) * 0.08;
      at2[1] += (aim[1] - at2[1]) * 0.08;
      gl.uniform2f(u.size, el.width, el.height);
      gl.uniform1f(u.time, still ? 4 : now / 1000);
      gl.uniform3fv(u.from, rgb(shown));
      gl.uniform3fv(u.to, rgb(next));
      gl.uniform1f(u.mixer, mixer);
      gl.uniform2f(u.pointer, at2[0], at2[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // About 30 frames a second, and nothing at all while off screen
    const loop = (now: number) => {
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
      if (now - last < 30) return;
      last = now;
      draw(now);
    };
    const start = () => {
      if (still) draw(performance.now());
      else if (!frame) frame = requestAnimationFrame(loop);
    };
    wake.current = start;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      const unit = Math.min(box.height, box.width * 1.25) / 2;
      const to = [(event.clientX - box.left - box.width / 2) / unit, -(event.clientY - box.top - box.height / 2) / unit];
      if (at2[0] > 5) at2.splice(0, 2, ...to);
      aim.splice(0, 2, ...to);
    };

    const sizes = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    sizes.observe(el);
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    sight.observe(el);
    window.addEventListener('pointermove', move, {passive: true});
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener('pointermove', move);
      wake.current = () => {};
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />;
}
