import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function PayoutChart({ monthly }: { monthly: number }) {
  const payout = Math.round(monthly);
  const data = MONTHS.map((month, i) => ({
    month,
    payout,
    total: payout * (i + 1),
  }));

  return (
    <div className="h-72 w-full md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gold-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c4a35a" stopOpacity={0.38} />
              <stop offset="100%" stopColor="#c4a35a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="month"
            tick={{ fill: "#9a8b72", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tick={{ fill: "#9a8b72", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={56}
            tickFormatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Tooltip content={<ChartTip />} cursor={{ stroke: "rgba(232,213,163,0.45)", strokeWidth: 1 }} />
          <Area type="monotone" dataKey="total" stroke="#e8d5a3" strokeWidth={2} fill="url(#gold-fill)" activeDot={{ r: 5, fill: "#e8d5a3", stroke: "#080705" }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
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
    <div className="border border-white/15 bg-black/85 px-4 py-3 backdrop-blur-md">
      <p className="text-[0.62rem] tracking-[0.2em] text-champagne uppercase">{label}</p>
      <p className="mt-1 font-display text-3xl tabular-nums">${point.total.toLocaleString()}</p>
      <p className="mt-1 text-xs text-muted">${point.payout.toLocaleString()} that month</p>
    </div>
  );
}
