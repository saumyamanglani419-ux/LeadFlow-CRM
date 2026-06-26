import StatsCard from "./StatsCard";

export default function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-6 mt-8">

      <StatsCard
        title="Total Users"
        value={stats.totalUsers}
      />

      <StatsCard
        title="Total Products"
        value={stats.totalProducts}
      />

      <StatsCard
        title="Total Leads"
        value={stats.totalLeads}
      />

    </div>
  );
}