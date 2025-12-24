import React from "react";

const SummaryCard = React.memo(({ title, value }) => {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-1">{value}</h2>
    </div>
  );
});

export default SummaryCard;
