import { useEffect, useState, type ComponentType } from "react";

export function YearChart({ monthly }: { monthly: number }) {
  const [Chart, setChart] = useState<ComponentType<{ monthly: number }> | null>(null);
  useEffect(() => {
    let live = true;
    import("@/components/payout-chart").then((mod) => {
      if (live) setChart(() => mod.PayoutChart);
    });
    return () => {
      live = false;
    };
  }, []);
  if (!Chart) return <div className="h-72 md:h-80" />;
  return <Chart monthly={monthly} />;
}
