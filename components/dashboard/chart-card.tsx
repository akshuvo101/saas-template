export default function ChartCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">
            Revenue Analytics
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Last 6 months performance
          </p>
        </div>
      </div>

      {/* Fake Chart */}
      <div className="mt-10 flex h-72 items-end gap-4">
        {[40, 70, 55, 90, 60, 120].map((item, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-3xl bg-gradient-to-t from-violet-500 to-cyan-500"
            style={{
              height: `${item}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}