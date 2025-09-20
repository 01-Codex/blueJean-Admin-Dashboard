"use client";

import CustomLineChart from "@/components/customLineChart";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faUsers } from "@fortawesome/free-solid-svg-icons";

const ChartSection = ({ dashboardData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <FontAwesomeIcon icon={faChartLine} />
          </div>
          <h1 className="text-lg font-semibold text-gray-800">Sales</h1>
        </div>
        <div className="w-full h-[300px] text-blue-600">
          <CustomLineChart
            data={dashboardData.salesChartData}
            yKey="sales"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
            <FontAwesomeIcon icon={faUsers} />
          </div>
          <h1 className="text-lg font-semibold text-gray-800">Customers</h1>
        </div>
        <div className="w-full h-[300px] text-green-600">
          <CustomLineChart
            data={dashboardData.customerChartData}
            yKey="count"
          />
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
