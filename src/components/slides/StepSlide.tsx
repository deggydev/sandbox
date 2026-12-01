import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { Icon } from '@iconify/react';
import { useStepNav } from '../presentation/stepNavigation';
import { ClassTimer } from './interactive';
import './steps.css';

/* =========================================================================
   StepSlide (type: 'steps'): diapositiva por pasos.
   Un escenario SVG donde cada paso hace aparecer figuras en secuencia
   (tarjetas, equipos, flechas, stickers, tablas, bits...) y, a la derecha,
   una nota corta que explica el paso. Abajo: Anterior · puntitos ·
   Siguiente · reiniciar · Ver todo. Las flechas y el espacio avanzan
   primero los pasos y luego la diapositiva.

   Cada elemento lleva:
     step  → paso en el que aparece (0 = primero)
     to    → último paso en el que se ve (opcional: luego desaparece)
     at    → segundos después de entrar al paso (opcional; si falta, se
             reparten solos cada 0.6 s en el orden en que están escritos)
   ========================================================================= */

export type StepTone = 'primary' | 'green' | 'amber' | 'violet' | 'cyan' | 'rose' | 'text' | 'muted';
type Pt = [number, number];
type Anim = 'pop' | 'rise' | 'fade' | 'stamp';
export type TextPart = { text: string; tone?: StepTone };
type RichText = string | TextPart[];
type BoxLine = string | { text: string; tone?: StepTone; bold?: boolean };

interface ElementBase {
  id?: string;
  step: number;
  to?: number;
  at?: number;
  anim?: Anim;
}

export type StepElement = ElementBase &
  (
    | { kind: 'box'; x: number; y: number; w: number; title?: string; icon?: string; tone?: StepTone; lines?: BoxLine[]; size?: number }
    | { kind: 'device'; x: number; y: number; icon: string; label?: string; sub?: string; tone?: StepTone; r?: number; side?: 'bottom' | 'left' | 'right' }
    | { kind: 'text'; x: number; y: number; text: RichText; size?: number; tone?: StepTone; weight?: number; anchor?: 'start' | 'middle' | 'end'; mono?: boolean; italic?: boolean }
    | { kind: 'line'; points: Pt[]; tone?: StepTone; dashed?: boolean; arrow?: boolean; width?: number }
    | { kind: 'packet'; points: Pt[]; tone?: StepTone; dur?: number; label?: string }
    | { kind: 'sticker'; x: number; y: number; text: string; tone?: StepTone; rotate?: number; size?: number }
    | { kind: 'chip'; x: number; y: number; text: RichText; tone?: StepTone; size?: number; mono?: boolean }
    | { kind: 'brace'; x1: number; x2: number; y: number; label?: string; tone?: StepTone; up?: boolean }
    | { kind: 'bits'; x: number; y: number; bits: string; net: number; cell?: number; cellH?: number; gap?: number; netTone?: StepTone; hostTone?: StepTone; labels?: string[] }
    | { kind: 'octets'; x: number; y: number; ip: string; net?: number; w?: number; h?: number; gap?: number; netTone?: StepTone; hostTone?: StepTone; caption?: string }
    | { kind: 'table'; x: number; y: number; cols: Array<{ label: string; w: number; align?: 'start' | 'middle' }>; rows: string[][]; rowH?: number; rowGap?: number; highlight?: number; tone?: StepTone }
  );

export interface StepInfo {
  title: string;
  text?: string;
}

interface StepSlideProps {
  title?: string;
  titleAccent?: string;
  kicker?: string;
  icon?: string;
  steps?: StepInfo[];
  elements?: StepElement[];
  stage?: { w: number; h: number };
  sources?: string;
  /** Minutos del temporizador (ejercicios guiados). */
  minutes?: number;
}

/* ---------------- Colores (todo sale del tema) ---------------- */

const TONE: Record<StepTone, string> = {
  primary: 'var(--app-primary)',
  green: '#10b981',
  amber: '#f59e0b',
  violet: '#8b5cf6',
  cyan: '#06b6d4',
  rose: '#f43f5e',
  text: 'var(--app-text)',
  muted: 'var(--app-muted)',
};

/** Color para texto: se mezcla con el color de texto del tema para que se lea en claro y en oscuro. */
function ink(t: StepTone = 'text') {
  return t === 'text' || t === 'muted' ? TONE[t] : `color-mix(in srgb, ${TONE[t]} 72%, var(--app-text))`;
}

function toneVars(t: StepTone = 'primary'): CSSProperties {
  return { ['--c' as string]: TONE[t], ['--ink' as string]: ink(t) } as CSSProperties;
}

const MONO = "ui-monospace, 'Cascadia Code', 'JetBrains Mono', Consolas, monospace";

/* ---------------- Utilidades ---------------- */

function blurOnPointer(e: MouseEvent<HTMLElement>) {
  e.currentTarget.blur();
}

function reveal(anim: Anim, delay: number, instant: boolean, extra = '') {
  return {
    className: `st-rv st-rv--${anim}${instant ? ' is-instant' : ''}${extra ? ` ${extra}` : ''}`,
    style: { animationDelay: `${instant ? 0 : delay}s` } as CSSProperties,
  };
}

function pathOf(points: Pt[]) {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
}

function cleanId(id: string) {
  return `st${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** Ajusta el ancho del fondo (rect) al texto medido. Toca el DOM directo: sin re-render. */
function useFitRect(textRef: RefObject<SVGTextElement | null>, rectRef: RefObject<SVGRectElement | null>, cx: number, padX: number, dep: string) {
  useLayoutEffect(() => {
    const fit = () => {
      const t = textRef.current;
      const r = rectRef.current;
      if (!t || !r) return;
      const w = t.getBBox().width;
      if (w <= 0) return;
      r.setAttribute('x', String(cx - w / 2 - padX));
      r.setAttribute('width', String(w + padX * 2));
    };
    fit();
    document.fonts?.ready.then(fit).catch(() => {});
  }, [textRef, rectRef, cx, padX, dep]);
}

function partsOf(text: RichText): TextPart[] {
  return typeof text === 'string' ? [{ text }] : text;
}

function plainOf(text: RichText) {
  return partsOf(text).map((p) => p.text).join('');
}

function Parts({ text }: { text: RichText }) {
  return (
    <>
      {partsOf(text).map((p, i) => (
        <tspan key={i} style={p.tone ? { fill: ink(p.tone) } : undefined}>{p.text}</tspan>
      ))}
    </>
  );
}

/* ---------------- Elementos del escenario ---------------- */

interface ElProps<K extends StepElement['kind']> {
  el: Extract<StepElement, { kind: K }>;
  delay: number;
  instant: boolean;
}

function BoxEl({ el, delay, instant }: ElProps<'box'>) {
  const size = el.size ?? 15;
  const lineH = size * 1.55;
  const lines = el.lines ?? [];
  const top = el.title ? 44 : 16;
  const h = top + lines.length * lineH + 14;
  return (
    <g {...reveal(el.anim ?? 'rise', delay, instant)}>
      <rect x={el.x} y={el.y} width={el.w} height={h} rx={14} className="st-box" style={toneVars(el.tone)} />
      {el.title && (
        <>
          {el.icon && <Icon icon={el.icon} x={el.x + 16} y={el.y + 13} width={20} height={20} style={{ color: TONE[el.tone ?? 'primary'] }} />}
          <text x={el.x + (el.icon ? 44 : 18)} y={el.y + 29} className="st-box-title">{el.title}</text>
        </>
      )}
      {lines.map((ln, i) => {
        const line = typeof ln === 'string' ? { text: ln } : ln;
        return (
          <text
            key={i}
            x={el.x + 18}
            y={el.y + top + size + i * lineH}
            xmlSpace="preserve"
            style={{ fontFamily: MONO, fontSize: size, fill: ink(line.tone), fontWeight: line.bold ? 800 : 500 }}
          >
            {line.text}
          </text>
        );
      })}
    </g>
  );
}

function DeviceEl({ el, delay, instant }: ElProps<'device'>) {
  const r = el.r ?? 32;
  const side = el.side ?? 'bottom';
  const isx = r * 1.15;
  const lx = side === 'bottom' ? el.x : side === 'right' ? el.x + r + 12 : el.x - r - 12;
  const anchor = side === 'bottom' ? 'middle' : side === 'right' ? 'start' : 'end';
  const ly = side === 'bottom' ? el.y + r + 21 : el.y + (el.sub ? -2 : 5);
  return (
    <g {...reveal(el.anim ?? 'pop', delay, instant)}>
      <circle cx={el.x} cy={el.y} r={r} className="st-device" style={toneVars(el.tone)} />
      <Icon icon={el.icon} x={el.x - isx / 2} y={el.y - isx / 2} width={isx} height={isx} style={{ color: TONE[el.tone ?? 'primary'] }} />
      {el.label && <text x={lx} y={ly} className="st-label" style={{ textAnchor: anchor }}>{el.label}</text>}
      {el.sub && <text x={lx} y={ly + 18} className="st-sub" style={{ textAnchor: anchor, fontFamily: MONO }}>{el.sub}</text>}
    </g>
  );
}

function TextEl({ el, delay, instant }: ElProps<'text'>) {
  return (
    <g {...reveal(el.anim ?? 'rise', delay, instant)}>
      <text
        x={el.x}
        y={el.y}
        xmlSpace="preserve"
        style={{
          fontSize: el.size ?? 18,
          fontWeight: el.weight ?? 700,
          fill: ink(el.tone),
          textAnchor: el.anchor ?? 'middle',
          fontFamily: el.mono ? MONO : undefined,
          fontStyle: el.italic ? 'italic' : undefined,
        }}
      >
        <Parts text={el.text} />
      </text>
    </g>
  );
}

function LineEl({ el, delay, instant }: ElProps<'line'>) {
  const uid = cleanId(useId());
  const d = pathOf(el.points);
  const color = TONE[el.tone ?? 'muted'];
  const width = el.width ?? 2.5;
  return (
    <g>
      <defs>
        <mask id={`${uid}-m`} maskUnits="userSpaceOnUse">
          <path
            d={d}
            pathLength={1}
            className={`st-draw${instant ? ' is-instant' : ''}`}
            style={{ animationDelay: `${instant ? 0 : delay}s` }}
            stroke="white"
            strokeWidth={28}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </mask>
        {el.arrow && (
          <marker id={`${uid}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={color} />
          </marker>
        )}
      </defs>
      <path
        d={d}
        mask={`url(#${uid}-m)`}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={el.dashed ? '7 7' : undefined}
        className={el.dashed ? 'st-ants' : undefined}
        markerEnd={el.arrow ? `url(#${uid}-a)` : undefined}
      />
    </g>
  );
}

function PacketEl({ el, delay, instant }: ElProps<'packet'>) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  const color = TONE[el.tone ?? 'amber'];
  return (
    <g {...reveal('fade', delay, instant)}>
      <g>
        <circle r={7} fill={color} className="st-packet" style={{ color }} />
        {el.label && <text y={-13} className="st-packet-label" style={{ fill: ink(el.tone ?? 'amber') }}>{el.label}</text>}
        <animateMotion dur={`${el.dur ?? 3}s`} repeatCount="indefinite" path={pathOf(el.points)} />
      </g>
    </g>
  );
}

function StickerEl({ el, delay, instant }: ElProps<'sticker'>) {
  const textRef = useRef<SVGTextElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const size = el.size ?? 17;
  const h = size * 2.1;
  const guess = el.text.length * size * 0.78;
  useFitRect(textRef, rectRef, el.x, 14, el.text);
  return (
    <g {...reveal(el.anim ?? 'stamp', delay, instant)}>
      <g transform={`rotate(${el.rotate ?? -6} ${el.x} ${el.y})`} style={toneVars(el.tone ?? 'rose')}>
        <rect ref={rectRef} x={el.x - guess / 2 - 14} y={el.y - h / 2} width={guess + 28} height={h} rx={6} className="st-sticker" />
        <text ref={textRef} x={el.x} y={el.y + size * 0.36} className="st-sticker-text" style={{ fontSize: size }}>{el.text}</text>
      </g>
    </g>
  );
}

function ChipEl({ el, delay, instant }: ElProps<'chip'>) {
  const textRef = useRef<SVGTextElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const size = el.size ?? 15;
  const h = size * 2.2;
  const plain = plainOf(el.text);
  const guess = plain.length * size * 0.6;
  useFitRect(textRef, rectRef, el.x, 16, plain);
  return (
    <g {...reveal(el.anim ?? 'pop', delay, instant)} style={toneVars(el.tone ?? 'primary')}>
      <rect ref={rectRef} x={el.x - guess / 2 - 16} y={el.y - h / 2} width={guess + 32} height={h} rx={h / 2} className="st-chip" />
      <text
        ref={textRef}
        x={el.x}
        y={el.y + size * 0.36}
        xmlSpace="preserve"
        className="st-chip-text"
        style={{ fontSize: size, fontFamily: el.mono === false ? undefined : MONO }}
      >
        <Parts text={el.text} />
      </text>
    </g>
  );
}

function BraceEl({ el, delay, instant }: ElProps<'brace'>) {
  const dir = el.up ? -1 : 1;
  const mid = (el.x1 + el.x2) / 2;
  const y = el.y;
  const d = `M${el.x1} ${y} L${el.x1} ${y + 10 * dir} L${el.x2} ${y + 10 * dir} L${el.x2} ${y} M${mid} ${y + 10 * dir} L${mid} ${y + 18 * dir}`;
  const tone = el.tone ?? 'primary';
  return (
    <g>
      <path
        d={d}
        pathLength={1}
        className={`st-draw${instant ? ' is-instant' : ''}`}
        style={{ animationDelay: `${instant ? 0 : delay}s` }}
        fill="none"
        stroke={TONE[tone]}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {el.label && (
        <g {...reveal('rise', delay + 0.45, instant)}>
          <text x={mid} y={y + (el.up ? -28 : 40)} className="st-brace-label" style={{ fill: ink(tone) }}>{el.label}</text>
        </g>
      )}
    </g>
  );
}

function BitsEl({ el, delay, instant }: ElProps<'bits'>) {
  const cell = el.cell ?? 19;
  const cellH = el.cellH ?? cell * 1.45;
  const gap = el.gap ?? 18;
  const groups = el.bits.split('.');
  const fontSize = Math.min(cell * 0.72, cellH * 0.6);
  let index = 0;
  let x = el.x;
  const out: ReactNode[] = [];
  groups.forEach((g, gi) => {
    const gx = x;
    [...g].forEach((b) => {
      const i = index++;
      const tone = i < el.net ? el.netTone ?? 'primary' : el.hostTone ?? 'green';
      const cx = x;
      out.push(
        <g key={`b${i}`} {...reveal('rise', delay + i * 0.03, instant)} style={toneVars(tone)}>
          <rect x={cx + 1} y={el.y} width={cell - 2} height={cellH} rx={4} className="st-cell" />
          <text x={cx + cell / 2} y={el.y + cellH / 2 + fontSize * 0.36} className="st-cell-text" style={{ fontSize, fontFamily: MONO }}>{b}</text>
        </g>,
      );
      x += cell;
    });
    if (el.labels?.[gi]) {
      out.push(
        <g key={`l${gi}`} {...reveal('rise', delay + index * 0.03 + 0.2, instant)}>
          <text x={(gx + x) / 2} y={el.y + cellH + 24} className="st-bits-label" style={{ fontFamily: MONO }}>{el.labels[gi]}</text>
        </g>,
      );
    }
    x += gap;
  });
  return <g>{out}</g>;
}

function OctetsEl({ el, delay, instant }: ElProps<'octets'>) {
  const w = el.w ?? 130;
  const h = el.h ?? 78;
  const gap = el.gap ?? 40;
  const parts = el.ip.split('.');
  return (
    <g>
      {parts.map((p, i) => {
        const x = el.x + i * (w + gap);
        let tone: StepTone = 'primary';
        if (el.net !== undefined) {
          if ((i + 1) * 8 <= el.net) tone = el.netTone ?? 'primary';
          else if (i * 8 >= el.net) tone = el.hostTone ?? 'green';
          else tone = 'amber';
        }
        return (
          <g key={i}>
            <g {...reveal(el.anim ?? 'pop', delay + i * 0.3, instant)} style={toneVars(tone)}>
              <rect x={x} y={el.y} width={w} height={h} rx={14} className={`st-octet${el.net !== undefined ? ' is-colored' : ''}`} />
              <text x={x + w / 2} y={el.y + h / 2 + 13} className="st-octet-text" style={{ fontFamily: MONO }}>{p}</text>
              {el.caption && <text x={x + w / 2} y={el.y + h + 22} className="st-octet-caption">{el.caption}</text>}
            </g>
            {i < parts.length - 1 && (
              <g {...reveal('fade', delay + i * 0.3 + 0.15, instant)}>
                <text x={x + w + gap / 2} y={el.y + h / 2 + 14} className="st-octet-dot">.</text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

function TableEl({ el, delay, instant }: ElProps<'table'>) {
  const rowH = el.rowH ?? 40;
  const rowGap = el.rowGap ?? 0.45;
  const totalW = el.cols.reduce((s, c) => s + c.w, 0);
  const tone = el.tone ?? 'primary';
  const colX: number[] = [];
  el.cols.reduce((acc, c) => {
    colX.push(acc);
    return acc + c.w;
  }, el.x);
  const cellX = (ci: number) => (el.cols[ci].align === 'start' ? colX[ci] + 16 : colX[ci] + el.cols[ci].w / 2);
  const anchorOf = (ci: number) => (el.cols[ci].align === 'start' ? 'start' : 'middle');
  return (
    <g style={toneVars(tone)}>
      <g {...reveal('fade', delay, instant)}>
        <rect x={el.x} y={el.y} width={totalW} height={rowH} rx={10} className="st-th" />
        {el.cols.map((c, ci) => (
          <text key={ci} x={cellX(ci)} y={el.y + rowH / 2 + 5} className="st-th-text" style={{ textAnchor: anchorOf(ci) }}>{c.label}</text>
        ))}
      </g>
      {el.rows.map((row, ri) => {
        const y = el.y + (ri + 1) * (rowH + 4);
        return (
          <g key={ri} {...reveal('rise', delay + (ri + 1) * rowGap, instant)}>
            <rect x={el.x} y={y} width={totalW} height={rowH} rx={10} className={`st-tr${el.highlight === ri ? ' is-hl' : ''}`} />
            {row.map((cell, ci) => (
              <text
                key={ci}
                x={cellX(ci)}
                y={y + rowH / 2 + 5}
                className="st-td-text"
                style={{ textAnchor: anchorOf(ci), fontFamily: ci === 0 ? undefined : MONO, fontWeight: ci === 0 ? 800 : 600 }}
              >
                {cell}
              </text>
            ))}
          </g>
        );
      })}
    </g>
  );
}

function StepEl({ el, delay, instant: instantProp }: { el: StepElement; delay: number; instant: boolean }) {
  // Se decide una sola vez al aparecer: si cambiara después, reiniciaría la animación.
  const [instant] = useState(instantProp);
  switch (el.kind) {
    case 'box': return <BoxEl el={el} delay={delay} instant={instant} />;
    case 'device': return <DeviceEl el={el} delay={delay} instant={instant} />;
    case 'text': return <TextEl el={el} delay={delay} instant={instant} />;
    case 'line': return <LineEl el={el} delay={delay} instant={instant} />;
    case 'packet': return <PacketEl el={el} delay={delay} instant={instant} />;
    case 'sticker': return <StickerEl el={el} delay={delay} instant={instant} />;
    case 'chip': return <ChipEl el={el} delay={delay} instant={instant} />;
    case 'brace': return <BraceEl el={el} delay={delay} instant={instant} />;
    case 'bits': return <BitsEl el={el} delay={delay} instant={instant} />;
    case 'octets': return <OctetsEl el={el} delay={delay} instant={instant} />;
    case 'table': return <TableEl el={el} delay={delay} instant={instant} />;
    default: return null;
  }
}

/* ---------------- Diapositiva ---------------- */

interface StepState {
  step: number;
  instant: boolean;
  run: number;
}

export function StepSlide({
  title,
  titleAccent,
  kicker = 'Paso a paso',
  icon = 'mdi:gesture-tap-button',
  steps = [],
  elements = [],
  stage = { w: 900, h: 500 },
  sources,
  minutes,
}: StepSlideProps) {
  const n = Math.max(1, steps.length);
  const { register, entry } = useStepNav();
  const [state, setState] = useState<StepState>(() => ({ step: entry === 'end' ? n - 1 : 0, instant: entry === 'end', run: 0 }));
  const stateRef = useRef(state);

  const apply = (next: StepState) => {
    stateRef.current = next;
    setState(next);
  };

  useLayoutEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(
    () =>
      register({
        next: () => {
          const s = stateRef.current;
          if (s.step >= n - 1) return false;
          const next = { ...s, step: s.step + 1, instant: false };
          stateRef.current = next;
          setState(next);
          return true;
        },
        prev: () => {
          const s = stateRef.current;
          if (s.step <= 0) return false;
          const next = { ...s, step: s.step - 1, instant: true };
          stateRef.current = next;
          setState(next);
          return true;
        },
      }),
    [register, n],
  );

  // Momento de aparición de cada elemento dentro de su paso.
  const timings = useMemo(() => {
    const counters = new Map<number, number>();
    return elements.map((el) => {
      if (el.at !== undefined) return el.at;
      const i = counters.get(el.step) ?? 0;
      counters.set(el.step, i + 1);
      return 0.15 + i * 0.6;
    });
  }, [elements]);

  const { step, instant, run } = state;
  const goTo = (target: number) => {
    const t = Math.max(0, Math.min(n - 1, target));
    apply({ ...state, step: t, instant: t < step });
  };
  const info = steps[step];

  return (
    <div className="slide-shell slide-shell--content st-slide flex-1">
      <div className="slide-heading">
        <div className="st-head-row">
          <div className="slide-kicker mb-2"><Icon icon={icon} /> {kicker}</div>
          {minutes && <ClassTimer minutes={minutes} />}
        </div>
        <h2 className="slide-title text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
          {title} {titleAccent && <em className="st-accent">{titleAccent}</em>}
        </h2>
      </div>

      <div className="st-body">
        <div className="st-stage" style={{ ['--st-ratio' as string]: `${stage.w} / ${stage.h}` } as CSSProperties}>
          <svg key={run} viewBox={`0 0 ${stage.w} ${stage.h}`} className="st-svg" role="img" aria-label={info?.title ?? title} preserveAspectRatio="xMidYMid meet">
            {elements.map((el, i) => {
              const visible = el.step <= step && (el.to === undefined || step <= el.to);
              if (!visible) return null;
              return <StepEl key={el.id ?? i} el={el} delay={timings[i]} instant={instant || el.step < step} />;
            })}
          </svg>
        </div>

        {info && (
          <aside key={step} className="st-note" aria-live="polite">
            <p className="st-note-step">Paso {step + 1} de {n}</p>
            <h3>{info.title}</h3>
            {info.text && <p className="slide-rich-text" dangerouslySetInnerHTML={{ __html: info.text }} />}
          </aside>
        )}
      </div>

      <div className="st-bar">
        <button type="button" className="st-btn" onMouseUp={blurOnPointer} onClick={() => goTo(step - 1)} disabled={step === 0}>
          <Icon icon="mdi:arrow-left" /> Anterior
        </button>
        <div className="st-dots" role="tablist" aria-label="Pasos">
          {Array.from({ length: n }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === step}
              aria-label={`Paso ${i + 1}: ${steps[i]?.title ?? ''}`}
              title={steps[i]?.title}
              onMouseUp={blurOnPointer}
              onClick={() => goTo(i)}
              className={`st-dot${i === step ? ' is-active' : ''}${i < step ? ' is-done' : ''}`}
            />
          ))}
        </div>
        <button type="button" className="st-btn st-btn--main" onMouseUp={blurOnPointer} onClick={() => goTo(step + 1)} disabled={step === n - 1}>
          Siguiente <Icon icon="mdi:arrow-right" />
        </button>
        <button
          type="button"
          className="st-btn st-btn--icon"
          onMouseUp={blurOnPointer}
          onClick={() => apply({ step: 0, instant: false, run: run + 1 })}
          aria-label="Repetir desde el inicio"
          title="Repetir desde el inicio"
        >
          <Icon icon="mdi:restart" />
        </button>
        <button type="button" className="st-btn" onMouseUp={blurOnPointer} onClick={() => apply({ ...state, step: n - 1, instant: true })}>
          Ver todo
        </button>
        <span className="st-hint">← → o espacio</span>
        {sources && <p className="st-sources">{sources}</p>}
      </div>
    </div>
  );
}
