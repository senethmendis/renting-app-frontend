import { use, useEffect, useState } from "react";
import { getDashboardStates } from "../service";

const BentoGridDashboard = () => {
  const [dashboardData, setDashboardData] = useState({});

  const fetchDashboardStates = async () => {
    try {
      const response = await getDashboardStates();
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard states:", error);
    }
  };

  useEffect(() => {
    fetchDashboardStates();
  }, []);

  return (
    <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">
      {/* Total Items */}
      <div className="relative lg:row-span-2">
        <div className="absolute inset-px rounded-lg bg-gradient-to-t from-purple-500 to-violet-900 lg:rounded-l-4xl" />
        <div className="relative flex h-full flex-col justify-center items-center overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
          <div className="flex flex-col items-center gap-2 px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
            <span className="text-4xl">📦</span>
            <span className="text-lg font-semibold text-white">
              Total Items
            </span>
            <span className="text-3xl font-bold text-white">
              {dashboardData.itemCount || 0}
            </span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 lg:rounded-l-4xl" />
      </div>
      {/* Total Rents Given */}
      <div className="relative max-lg:row-start-1">
        <div className="absolute inset-px rounded-lg bg-gradient-to-t from-purple-500 to-violet-900 max-lg:rounded-t-4xl" />
        <div className="relative flex h-full flex-col justify-center items-center overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
          <span className="text-4xl">🏠</span>
          <span className="text-lg font-semibold text-white">
            Total Rents Given
          </span>
          <span className="text-3xl font-bold text-white">
            {dashboardData.renterCount || 0}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-t-4xl" />
      </div>
      {/* Total Users */}
      <div className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2">
        <div className="absolute inset-px rounded-lg bg-gradient-to-t from-purple-500 to-violet-900" />
        <div className="relative flex h-full flex-col justify-center items-center overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
          <span className="text-4xl">👤</span>
          <span className="text-lg font-semibold text-white">Total Users</span>
          <span className="text-3xl font-bold text-white">
            {dashboardData.userCount || 0}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15" />
      </div>
    </div>
  );
};
export default BentoGridDashboard;
