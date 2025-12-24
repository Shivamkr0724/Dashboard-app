import React from "react";

const KpiCard = React.memo(
  ({ title, value, icon: Icon, trend, trendType }) => {
    return (
      <div className="flex items-center gap-4 bg-white rounded-xl px-6 py-5 shadow-sm">
        {/* Icon */}
        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100">
          <Icon className="w-7 h-7 text-green-600" />
        </div>

        {/* Content */}
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="text-2xl font-bold text-gray-900">
            {value}
          </h2>

          {trend && (
            <p
              className={`text-sm mt-1 flex items-center gap-1 ${
                trendType === "up"
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {trendType === "up" ? "↑" : "↓"} {trend} this month
            </p>
          )}
        </div>
      </div>
    );
  }
);

export default KpiCard;
