"use client";

import RecentOrderSection from "./recentOrderSection";
import ChartSection from "./chartSection";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faUserTie, faDollarSign } from "@fortawesome/free-solid-svg-icons";

const Dashboard = ({ dashboardData }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <FontAwesomeIcon icon={faUsers} size="lg" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-gray-500 uppercase">
              Total Buyers
            </h1>
            <p className="text-2xl font-bold text-gray-800">
              {dashboardData?.totalBuyers}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-green-100 text-green-600">
            <FontAwesomeIcon icon={faUserTie} size="lg" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-gray-500 uppercase">
              Total Customers
            </h1>
            <p className="text-2xl font-bold text-gray-800">
              {dashboardData?.totalCustomers}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4 border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
            <FontAwesomeIcon icon={faDollarSign} size="lg" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-gray-500 uppercase">
              Total Revenue
            </h1>
            <p className="text-2xl font-bold text-gray-800">
              ${dashboardData?.totalRevenue?.toFixed(2) || 0}
            </p>
          </div>
        </div>
      </div>

      <RecentOrderSection orders={dashboardData.orders} />
      <ChartSection dashboardData={dashboardData} />
    </div>
  );
};

export default Dashboard;
