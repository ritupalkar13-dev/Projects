import React from "react";

const StatCard = ({ statsData }) => {
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {statsData.map((stat, index) => (
        <div key={index} className="mb-3 px-2">
          <div className="h-full shadow-sm border border-gray-200 bg-white">
            <div className="flex flex-col justify-between items-center p-3 py-2 h-full">
              
              {/* Top content */}
              <div className="flex justify-between items-center w-full">
                <div
                  className="icon-container text-gray-400"
                  style={{ fontSize: "2rem" }}
                >
                  {stat.icon}
                </div>

                <div
                  className="text-white"
                  style={{ fontSize: "2rem" }}
                >
                  {stat.count}
                </div>
              </div>

              {/* Title */}
              <div
                className="text-start mt-3 w-full"
                style={{ fontSize: "1.1rem" }}
              >
                {stat.title}
              </div>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatCard;
