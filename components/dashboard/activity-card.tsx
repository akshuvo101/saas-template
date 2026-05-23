const activities = [
  "New user signed up",
  "Project updated",
  "Subscription purchased",
  "Analytics exported",
];

export default function ActivityCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
      <h2 className="text-lg font-bold text-white">
        Recent Activity
      </h2>

      <div className="mt-6 space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-2xl border border-white/5 bg-black/20 px-4 py-3"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />

            <p className="text-sm text-gray-300">
              {activity}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}