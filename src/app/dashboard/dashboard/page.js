"use client";

import Loader from "@/components/ui/Loader";
import StatsGrid from "@/features/dashboard/components/StatsGrid";
import { getDashboardStats } from "@/features/dashboard/services/dashboardService";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();

      // console.log(data);

      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!stats) {
    return <Loader/>
  }

  return (
    <div>
      <h1 className="text-4xl p-10 font-bold">Dashboard</h1>

      <StatsGrid stats={stats} />
    </div>
  );
}