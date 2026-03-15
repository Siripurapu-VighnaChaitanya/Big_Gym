export default function DashboardPage() {
  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <h1 className="text-5xl font-bebas text-white mb-6 uppercase tracking-wider">
          Member <span className="text-accent">Dashboard</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Welcome back! Your personal dashboard is ready. 
          Here you can view your active plans, class schedules, and track your progress.
        </p>
      </div>
    </div>
  );
}
