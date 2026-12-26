import { VisualBlock } from '../types/saberpro';
import { AlertTriangle, Info, Megaphone, Store } from 'lucide-react';
import { SpeakButton } from './SpeakButton';

export function VisualBlockRenderer({
  visual,
  showEnglishAudio = false,
}: {
  visual: VisualBlock;
  showEnglishAudio?: boolean;
}) {
  switch (visual.type) {
    case 'table':
      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] overflow-hidden">
          {visual.title && (
            <div className="px-4 py-2.5 border-b border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#1C1B19] text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
              {visual.title}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5]/70 dark:bg-[#1C1B19]/70">
                  {visual.headers.map((h, i) => (
                    <th
                      key={i}
                      className={`px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E] ${
                        visual.align?.[i] === 'right'
                          ? 'text-right'
                          : visual.align?.[i] === 'center'
                            ? 'text-center'
                            : 'text-left'
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visual.rows.map((row, ri) => (
                  <tr
                    key={ri}
                    className="border-b last:border-b-0 border-[#E7E2DA]/70 dark:border-[#2E2C29]/70 hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={`px-3.5 py-2.5 font-mono text-xs sm:text-sm ${
                          ci === 0 ? 'font-sans font-medium' : ''
                        } ${
                          visual.align?.[ci] === 'right'
                            ? 'text-right'
                            : visual.align?.[ci] === 'center'
                              ? 'text-center'
                              : 'text-left'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {visual.caption && (
            <div className="px-4 py-2 text-[11px] text-[#57534E] dark:text-[#A8A29E] border-t border-[#E7E2DA]/60 dark:border-[#2E2C29]/60">
              {visual.caption}
            </div>
          )}
        </div>
      );

    case 'bar-chart': {
      const width = 540;
      const height = 250;
      const pad = { top: 26, right: 20, bottom: 48, left: 48 };
      const plotW = width - pad.left - pad.right;
      const plotH = height - pad.top - pad.bottom;
      const allVals = visual.series.flatMap((s) => s.values);
      const maxVal = Math.max(...allVals, 1);
      const niceMax = Math.ceil((maxVal * 1.15) / 10) * 10 || maxVal;
      const groupW = plotW / visual.xLabels.length;
      const barW = Math.min(42, (groupW * 0.72) / visual.series.length);

      const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(niceMax * t));

      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] p-4 space-y-2">
          <div>
            <div className="text-sm font-bold">{visual.title}</div>
            {visual.subtitle && (
              <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">{visual.subtitle}</div>
            )}
          </div>
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            {ticks.map((tick) => {
              const y = pad.top + plotH - (tick / niceMax) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    x2={width - pad.right}
                    y1={y}
                    y2={y}
                    className="stroke-[#E7E2DA] dark:stroke-[#2E2C29]"
                    strokeDasharray={tick === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#57534E] dark:fill-[#A8A29E] text-[11px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {visual.xLabels.map((lbl, gi) => {
              const groupStart = pad.left + gi * groupW + (groupW - barW * visual.series.length) / 2;
              return (
                <g key={lbl}>
                  {visual.series.map((s, si) => {
                    const val = s.values[gi] ?? 0;
                    const bh = (val / niceMax) * plotH;
                    const x = groupStart + si * barW;
                    const y = pad.top + plotH - bh;
                    return (
                      <g key={s.name}>
                        <rect
                          x={x + 2}
                          y={y}
                          width={Math.max(8, barW - 4)}
                          height={Math.max(1, bh)}
                          rx={4}
                          fill={s.color ?? (si === 0 ? '#1D4ED8' : '#0F766E')}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 5}
                          textAnchor="middle"
                          className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[10px] font-mono font-semibold"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x={pad.left + gi * groupW + groupW / 2}
                    y={height - pad.bottom + 18}
                    textAnchor="middle"
                    className="fill-[#57534E] dark:fill-[#A8A29E] text-[11px]"
                  >
                    {lbl}
                  </text>
                </g>
              );
            })}

            {visual.yUnit && (
              <text
                x={pad.left}
                y={14}
                className="fill-[#57534E] dark:fill-[#A8A29E] text-[10px] font-mono"
              >
                Unidad: {visual.yUnit}
              </text>
            )}
          </svg>
          {visual.series.length > 1 && (
            <div className="flex flex-wrap gap-4 pt-1 text-xs">
              {visual.series.map((s, i) => (
                <span key={s.name} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: s.color ?? (i === 0 ? '#1D4ED8' : '#0F766E') }}
                  />
                  {s.name}
                </span>
              ))}
            </div>
          )}
        </div>
      );
    }

    case 'line-chart': {
      const width = 540;
      const height = 250;
      const pad = { top: 26, right: 24, bottom: 44, left: 48 };
      const plotW = width - pad.left - pad.right;
      const plotH = height - pad.top - pad.bottom;
      const allVals = visual.series.flatMap((s) => s.values);
      const minVal = Math.min(...allVals, 0);
      const maxVal = Math.max(...allVals, 1);
      const range = maxVal - minVal || 1;
      const niceMax = Math.ceil((maxVal + range * 0.1) / 5) * 5;
      const niceMin = Math.floor(minVal / 5) * 5;
      const niceRange = niceMax - niceMin || 1;
      const stepX = visual.xLabels.length > 1 ? plotW / (visual.xLabels.length - 1) : plotW;
      const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(niceMin + niceRange * t));

      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] p-4 space-y-2">
          <div>
            <div className="text-sm font-bold">{visual.title}</div>
            {visual.subtitle && (
              <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">{visual.subtitle}</div>
            )}
          </div>
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            {ticks.map((tick) => {
              const y = pad.top + plotH - ((tick - niceMin) / niceRange) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    x2={width - pad.right}
                    y1={y}
                    y2={y}
                    className="stroke-[#E7E2DA] dark:stroke-[#2E2C29]"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#57534E] dark:fill-[#A8A29E] text-[11px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {visual.xLabels.map((lbl, i) => (
              <text
                key={lbl}
                x={pad.left + i * stepX}
                y={height - pad.bottom + 20}
                textAnchor="middle"
                className="fill-[#57534E] dark:fill-[#A8A29E] text-[11px]"
              >
                {lbl}
              </text>
            ))}

            {visual.series.map((s, si) => {
              const color = s.color ?? (si === 0 ? '#1D4ED8' : '#B45309');
              const points = s.values
                .map((v, i) => `${pad.left + i * stepX},${pad.top + plotH - ((v - niceMin) / niceRange) * plotH}`)
                .join(' ');
              return (
                <g key={s.name}>
                  <polyline fill="none" stroke={color} strokeWidth={2.5} points={points} />
                  {s.values.map((v, i) => {
                    const cx = pad.left + i * stepX;
                    const cy = pad.top + plotH - ((v - niceMin) / niceRange) * plotH;
                    return (
                      <g key={i}>
                        <circle cx={cx} cy={cy} r={4} fill={color} />
                        <text
                          x={cx}
                          y={cy - 8}
                          textAnchor="middle"
                          className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[10px] font-mono font-semibold"
                        >
                          {v}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {visual.yUnit && (
              <text
                x={pad.left}
                y={14}
                className="fill-[#57534E] dark:fill-[#A8A29E] text-[10px] font-mono"
              >
                Unidad: {visual.yUnit}
              </text>
            )}
          </svg>
          <div className="flex flex-wrap gap-4 pt-1 text-xs">
            {visual.series.map((s, i) => (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <span
                  className="w-3 h-1 rounded-full"
                  style={{ backgroundColor: s.color ?? (i === 0 ? '#1D4ED8' : '#B45309') }}
                />
                {s.name}
              </span>
            ))}
          </div>
        </div>
      );
    }

    case 'uml-class': {
      const boxHeight = (c: (typeof visual.classes)[number]) =>
        32 + c.attributes.length * 16 + 10 + c.methods.length * 16 + 10;
      const getAnchor = (id: string) => {
        const c = visual.classes.find((x) => x.id === id)!;
        const w = c.width ?? 185;
        const h = boxHeight(c);
        return { cx: c.x + w / 2, cy: c.y + h / 2, x: c.x, y: c.y, w, h };
      };

      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] p-4 space-y-2 overflow-x-auto">
          <div className="text-sm font-bold">{visual.title}</div>
          <svg viewBox="0 0 510 340" className="w-full h-auto">
            {visual.relations.map((r, idx) => {
              const a = getAnchor(r.from);
              const b = getAnchor(r.to);
              const horizontal = Math.abs(a.cx - b.cx) > Math.abs(a.cy - b.cy);
              const x1 = horizontal ? (a.cx < b.cx ? a.x + a.w : a.x) : a.cx;
              const y1 = horizontal ? a.cy : a.cy < b.cy ? a.y + a.h : a.y;
              const x2 = horizontal ? (a.cx < b.cx ? b.x : b.x + b.w) : b.cx;
              const y2 = horizontal ? b.cy : a.cy < b.cy ? b.y : b.y + b.h;
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              return (
                <g key={idx}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    className="stroke-[#1C1917] dark:stroke-[#F5F2EB]"
                    strokeWidth={1.6}
                    strokeDasharray={r.kind === 'implementation' || r.kind === 'dependency' ? '5 4' : undefined}
                  />
                  {r.kind === 'composition' && (
                    <polygon
                      points={`${x1},${y1} ${x1 + 9},${y1 - 6} ${x1 + 18},${y1} ${x1 + 9},${y1 + 6}`}
                      className="fill-[#1C1917] dark:fill-[#F5F2EB]"
                    />
                  )}
                  {r.fromCard && (
                    <text
                      x={horizontal ? x1 + (r.kind === 'composition' ? 22 : 8) : x1 - 8}
                      y={horizontal ? y1 - 10 : y1 + 16}
                      textAnchor={horizontal ? 'start' : 'end'}
                      className="fill-[#1D4ED8] dark:fill-[#93C5FD] text-[11px] font-mono font-bold"
                    >
                      {r.fromCard}
                    </text>
                  )}
                  {r.toCard && (
                    <text
                      x={horizontal ? x2 - 8 : x2 - 8}
                      y={horizontal ? y2 - 10 : y2 - 8}
                      textAnchor="end"
                      className="fill-[#1D4ED8] dark:fill-[#93C5FD] text-[11px] font-mono font-bold"
                    >
                      {r.toCard}
                    </text>
                  )}
                  {r.label && (
                    <text
                      x={horizontal ? mx : mx + 10}
                      y={horizontal ? my - 10 : my + 4}
                      textAnchor={horizontal ? 'middle' : 'start'}
                      className="fill-[#57534E] dark:fill-[#A8A29E] text-[10.5px] italic"
                    >
                      {r.label}
                    </text>
                  )}
                </g>
              );
            })}

            {visual.classes.map((c) => {
              const w = c.width ?? 185;
              const h = boxHeight(c);
              const attrStart = 32;
              const methStart = attrStart + c.attributes.length * 16 + 10;
              return (
                <g key={c.id} transform={`translate(${c.x}, ${c.y})`}>
                  <rect
                    width={w}
                    height={h}
                    rx={6}
                    className="fill-[#FAF8F5] dark:fill-[#1C1B19] stroke-[#1C1917] dark:stroke-[#A8A29E]"
                    strokeWidth={1.5}
                  />
                  <rect
                    width={w}
                    height={26}
                    rx={6}
                    className="fill-[#1D4ED8]/10 dark:fill-[#1D4ED8]/25 stroke-[#1C1917] dark:stroke-[#A8A29E]"
                    strokeWidth={1.2}
                  />
                  <text
                    x={w / 2}
                    y={17}
                    textAnchor="middle"
                    className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[12px] font-bold"
                  >
                    {c.name}
                  </text>
                  {c.attributes.map((attr, ai) => (
                    <text
                      key={ai}
                      x={10}
                      y={attrStart + ai * 16 + 11}
                      className="fill-[#57534E] dark:fill-[#D6D3D1] text-[10.5px] font-mono"
                    >
                      {attr}
                    </text>
                  ))}
                  <line
                    x1={0}
                    x2={w}
                    y1={methStart - 4}
                    y2={methStart - 4}
                    className="stroke-[#1C1917]/40 dark:stroke-[#A8A29E]/40"
                  />
                  {c.methods.map((m, mi) => (
                    <text
                      key={mi}
                      x={10}
                      y={methStart + mi * 16 + 11}
                      className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[10.5px] font-mono"
                    >
                      {m}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
          {visual.caption && (
            <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">{visual.caption}</div>
          )}
        </div>
      );
    }

    case 'uml-usecase': {
      const nodeMap: Record<string, { x: number; y: number }> = {};
      visual.actors.forEach((a) => (nodeMap[a.id] = { x: a.x, y: a.y }));
      visual.useCases.forEach((u) => (nodeMap[u.id] = { x: u.x, y: u.y }));

      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] p-4 space-y-2 overflow-x-auto">
          <div className="text-sm font-bold">{visual.title}</div>
          <svg viewBox="0 0 530 220" className="w-full min-w-[440px] h-auto">
            <rect
              x={140}
              y={15}
              width={375}
              height={190}
              rx={10}
              className="fill-[#FAF8F5] dark:fill-[#1C1B19] stroke-[#57534E] dark:stroke-[#A8A29E]"
              strokeWidth={1.5}
            />
            <text
              x={327}
              y={34}
              textAnchor="middle"
              className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[12px] font-bold"
            >
              {visual.systemName}
            </text>

            {visual.links.map((l, i) => {
              const p1 = nodeMap[l.from];
              const p2 = nodeMap[l.to];
              if (!p1 || !p2) return null;
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              return (
                <g key={i}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    className="stroke-[#1D4ED8] dark:stroke-[#93C5FD]"
                    strokeWidth={1.6}
                    strokeDasharray={l.dashed ? '5 4' : undefined}
                    markerEnd={l.dashed ? 'url(#uc-arrow)' : undefined}
                  />
                  {l.label && (
                    <g>
                      <rect
                        x={mx - 30}
                        y={my - 10}
                        width={60}
                        height={16}
                        rx={4}
                        className="fill-white dark:fill-[#161513]"
                      />
                      <text
                        x={mx}
                        y={my + 2}
                        textAnchor="middle"
                        className="fill-[#1D4ED8] dark:fill-[#93C5FD] text-[10px] font-mono font-semibold"
                      >
                        {l.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            <defs>
              <marker id="uc-arrow" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#1D4ED8" />
              </marker>
            </defs>

            {visual.actors.map((a) => (
              <g key={a.id} transform={`translate(${a.x}, ${a.y})`}>
                <circle cx={0} cy={-22} r={8} fill="none" className="stroke-[#1C1917] dark:stroke-[#F5F2EB]" strokeWidth={1.8} />
                <line x1={0} y1={-14} x2={0} y2={8} className="stroke-[#1C1917] dark:stroke-[#F5F2EB]" strokeWidth={1.8} />
                <line x1={-14} y1={-6} x2={14} y2={-6} className="stroke-[#1C1917] dark:stroke-[#F5F2EB]" strokeWidth={1.8} />
                <line x1={0} y1={8} x2={-11} y2={24} className="stroke-[#1C1917] dark:stroke-[#F5F2EB]" strokeWidth={1.8} />
                <line x1={0} y1={8} x2={11} y2={24} className="stroke-[#1C1917] dark:stroke-[#F5F2EB]" strokeWidth={1.8} />
                <text y={40} textAnchor="middle" className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[11px] font-semibold">
                  {a.label}
                </text>
              </g>
            ))}

            {visual.useCases.map((u) => (
              <g key={u.id} transform={`translate(${u.x}, ${u.y})`}>
                <ellipse
                  rx={68}
                  ry={24}
                  className="fill-white dark:fill-[#252420] stroke-[#1D4ED8] dark:stroke-[#60A5FA]"
                  strokeWidth={1.5}
                />
                <text
                  textAnchor="middle"
                  y={4}
                  className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[11px] font-medium"
                >
                  {u.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    case 'architecture-flow': {
      const nmap = Object.fromEntries(visual.nodes.map((n) => [n.id, n]));
      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] p-4 space-y-2 overflow-x-auto">
          <div className="text-sm font-bold">{visual.title}</div>
          <svg viewBox="0 0 540 205" className="w-full min-w-[440px] h-auto">
            <defs>
              <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748B" />
              </marker>
            </defs>
            {visual.edges.map((e, i) => {
              const a = nmap[e.from];
              const b = nmap[e.to];
              if (!a || !b) return null;
              const aw = a.w ?? 96;
              const ah = a.h ?? 48;
              const bh = b.h ?? 48;
              return (
                <line
                  key={i}
                  x1={a.x + aw}
                  y1={a.y + ah / 2}
                  x2={b.x}
                  y2={b.y + bh / 2}
                  stroke="#64748B"
                  strokeWidth={1.6}
                  markerEnd="url(#arch-arrow)"
                />
              );
            })}
            {visual.nodes.map((n) => {
              const w = n.w ?? 96;
              const h = n.h ?? 48;
              const accent =
                n.kind === 'db'
                  ? '#047857'
                  : n.kind === 'cache'
                    ? '#B45309'
                    : n.kind === 'gateway'
                      ? '#7C3AED'
                      : n.kind === 'service'
                        ? '#1D4ED8'
                        : '#57534E';
              return (
                <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                  <rect
                    width={w}
                    height={h}
                    rx={8}
                    className="fill-[#FAF8F5] dark:fill-[#1C1B19]"
                    stroke={accent}
                    strokeWidth={1.8}
                  />
                  <text
                    x={w / 2}
                    y={21}
                    textAnchor="middle"
                    className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[10.5px] font-bold"
                  >
                    {n.label}
                  </text>
                  {n.sublabel && (
                    <text
                      x={w / 2}
                      y={36}
                      textAnchor="middle"
                      className="fill-[#57534E] dark:fill-[#A8A29E] text-[9.5px] font-mono"
                    >
                      {n.sublabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    case 'cpm-network': {
      const amap = Object.fromEntries(visual.activities.map((a) => [a.id, a]));
      const nw = 112;
      const nh = 50;
      return (
        <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#161513] p-4 space-y-2 overflow-x-auto">
          <div className="text-sm font-bold">{visual.title}</div>
          <svg viewBox="0 0 600 225" className="w-full min-w-[460px] h-auto">
            <defs>
              <marker id="cpm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#C2410C" />
              </marker>
            </defs>
            {visual.activities.map((act) =>
              act.deps.map((d) => {
                const prev = amap[d];
                if (!prev) return null;
                return (
                  <line
                    key={`${d}-${act.id}`}
                    x1={prev.x + nw}
                    y1={prev.y + nh / 2}
                    x2={act.x}
                    y2={act.y + nh / 2}
                    stroke="#C2410C"
                    strokeWidth={1.8}
                    markerEnd="url(#cpm-arrow)"
                  />
                );
              })
            )}
            {visual.activities.map((act) => (
              <g key={act.id} transform={`translate(${act.x}, ${act.y})`}>
                <rect
                  width={nw}
                  height={nh}
                  rx={10}
                  className="fill-[#FAF8F5] dark:fill-[#1C1B19] stroke-[#C2410C]"
                  strokeWidth={1.8}
                />
                <text
                  x={nw / 2}
                  y={21}
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[10.5px] font-bold"
                >
                  {act.label}
                </text>
                <text
                  x={nw / 2}
                  y={38}
                  textAnchor="middle"
                  className="fill-[#C2410C] dark:fill-orange-300 text-[11px] font-mono font-semibold"
                >
                  {act.duration} {visual.unit ?? 'sem'}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    case 'notice-sign': {
      const styleMap = {
        warning: 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-950 dark:text-amber-100',
        prohibition: 'bg-rose-50 dark:bg-rose-950/40 border-rose-600 text-rose-950 dark:text-rose-100',
        store: 'bg-blue-50 dark:bg-blue-950/40 border-blue-600 text-blue-950 dark:text-blue-100',
        info: 'bg-slate-50 dark:bg-slate-900 border-slate-500 text-slate-900 dark:text-slate-100',
      };
      const variant = visual.variant ?? 'info';
      const Icon =
        variant === 'warning'
          ? AlertTriangle
          : variant === 'store'
            ? Store
            : variant === 'prohibition'
              ? Megaphone
              : Info;
      return (
        <div className={`relative max-w-md mx-auto rounded-xl border-4 p-5 text-center shadow-sm ${styleMap[variant]}`}>
          {showEnglishAudio && (
            <div className="absolute top-2.5 right-2.5">
              <SpeakButton
                compact
                text={`${visual.heading ? `${visual.heading}. ` : ''}${visual.body}`}
                title="Escuchar aviso en inglés"
              />
            </div>
          )}
          <Icon className="w-6 h-6 mx-auto mb-2 opacity-80" />
          {visual.heading && (
            <div className="text-lg font-extrabold tracking-wide uppercase">{visual.heading}</div>
          )}
          <div className="text-sm font-medium mt-1.5 leading-relaxed">{visual.body}</div>
          {visual.footer && <div className="text-xs mt-2 opacity-75">{visual.footer}</div>}
        </div>
      );
    }

    case 'dialogue':
      return (
        <div className="rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#161513] p-4 space-y-3">
          {visual.context && (
            <div className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
              {visual.context}
            </div>
          )}
          <div className="space-y-2.5">
            {visual.lines.map((line, i) => (
              <div
                key={i}
                className={`flex flex-col ${line.isBlank ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-1.5 mb-1 px-1">
                  <span className="text-[11px] font-semibold text-[#57534E] dark:text-[#A39E96]">
                    {line.speaker}
                  </span>
                  {showEnglishAudio && !line.isBlank && (
                    <SpeakButton
                      compact
                      text={line.text}
                      title="Escuchar línea del diálogo"
                    />
                  )}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    line.isBlank
                      ? 'border-2 border-dashed border-[#1D4ED8]/60 bg-[#1D4ED8]/5 text-[#1D4ED8] dark:text-[#93C5FD] font-medium'
                      : 'bg-[#F8F6F1] dark:bg-[#252420] border border-[#DFD9CE] dark:border-[#2B2926]'
                  }`}
                >
                  {line.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'code-snippet':
      return (
        <div className="rounded-xl border border-[#2E2C29] bg-[#161513] text-[#F5F2EB] overflow-hidden">
          <div className="px-4 py-2 border-b border-[#2E2C29] flex items-center justify-between text-xs text-[#A8A29E]">
            <span>{visual.title ?? 'Código'}</span>
            <span className="font-mono uppercase">{visual.language}</span>
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
            <code>{visual.code}</code>
          </pre>
        </div>
      );
  }
}
