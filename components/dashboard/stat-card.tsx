import { ReactNode } from "react";

interface Props {
  title: string;
  value: string;
  growth: string;
  icon: ReactNode;
}

export default function StatCard({
  title,
  value,
  growth,
  icon,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-black text-white">
            {value}
          </h2>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-white">
          {icon}
        </div>
      </div>

      <p className="mt-5 text-sm text-emerald-400">
        {growth} this month
      </p>
    </div>
  );
}