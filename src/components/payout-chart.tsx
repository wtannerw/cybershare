import { useId } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function PayoutChart({ monthly }: { monthly: number }) {
  const payout = Math.round(monthly);
  const year = payout * 12;
  const fillId = `gold-fill-${useId().replace(/:/g, "")}`;
  const data = MONTHS.map((month, i) => ({
    month,
    payout,
    total: payout * (i + 1),
  }));

  return (
    <div>
      <div className="h-72 w-full md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 16, right: 8, left: 8, bottom: 0 }}>
            <defs>
              <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8d5a3" stopOpacity={0.28} />
                <stop offset="55%" stopColor="#c4a35a" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#c4a35a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgb(243 234 215 / 0.08)" vertical={false} />
            <XAxis dataKey="month" tick={<MonthTick />} axisLine={false} tickLine={false} interval={0} />
            <YAxis
              tick={<MoneyTick />}
              axisLine={false}
              tickLine={false}
              width={64}
              domain={[0, (max: number) => Math.ceil(max * 1.08)]}
            />
            <Tooltip
              content={<ChartTip />}
              cursor={{ stroke: "rgb(232 213 163 / 0.55)", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="total"
              stroke="#e8d5a3"
              strokeWidth={1.5}
              fill={`url(#${fillId})`}
              activeDot={{ r: 4.5, fill: "#080705", stroke: "#e8d5a3", strokeWidth: 1.5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-end justify-between border-t border-white/15 pt-5">
        <p className="text-[0.62rem] tracking-[0.22em] text-muted uppercase">Twelve-month total</p>
        <p className="font-display text-4xl text-champagne tabular-nums">${year.toLocaleString()}</p>
      </div>
    </div>
  );
}

function MonthTick({ x, y, payload }: { x?: number; y?: number; payload?: { value?: string } }) {
  if (x == null || y == null) return null;
  return (
    <text x={x} y={y + 18} textAnchor="middle" fill="#9a8b72" fontSize="10" letterSpacing="0.16em">
      {(payload?.value ?? "").slice(0, 3).toUpperCase()}
    </text>
  );
}

function MoneyTick({ x, y, payload }: { x?: number; y?: number; payload?: { value?: number } }) {
  if (x == null || y == null) return null;
  const value = Number(payload?.value ?? 0);
  return (
    <text x={x - 10} y={y + 4} textAnchor="end" fill="#9a8b72" fontSize="13" fontFamily="Bodoni Moda, Times New Roman, serif">
      ${value.toLocaleString()}
    </text>
  );
}

function ChartTip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { payload: { payout: number; total: number } }[];
  label?: string;
}) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return (
    <div className="border border-white/15 bg-black/90 px-4 py-3 shadow-[0_16px_40px_rgb(0_0_0/0.45)]">
      <p className="text-[0.62rem] tracking-[0.22em] text-champagne uppercase">{label}</p>
      <p className="mt-1 font-display text-3xl text-fg tabular-nums">${point.total.toLocaleString()}</p>
      <p className="mt-1 text-[0.7rem] tracking-wide text-muted">${point.payout.toLocaleString()} this month</p>
    </div>
  );
}
