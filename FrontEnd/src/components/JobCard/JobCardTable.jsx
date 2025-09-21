import React from "react";
import jobCardSampleData from "../../data/jobCardSampleData";



const JobCardTable = () => {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">Job Cards</h2>
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Job Card ID</th>
            <th className="border px-4 py-2">Train Number</th>
            <th className="border px-4 py-2">Trainset ID</th>
            <th className="border px-4 py-2">Component</th>
            <th className="border px-4 py-2">Work Type</th>
            <th className="border px-4 py-2">Priority</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Assigned To</th>
            <th className="border px-4 py-2">Reported Date</th>
          </tr>
        </thead>
        <tbody>
          {jobCardSampleData.map((job, index) => (
            <tr key={index} className="text-center">
              <td className="border px-4 py-2">{job.jobCardId}</td>
              <td className="border px-4 py-2">{job.train.trainNumber}</td>
              <td className="border px-4 py-2">{job.trainsetId}</td>
              <td className="border px-4 py-2">{job.assetComponent}</td>
              <td className="border px-4 py-2">{job.workType}</td>
              <td
                className={`border px-4 py-2 font-semibold ${
                  job.priority === "CRITICAL"
                    ? "text-red-600"
                    : job.priority === "HIGH"
                    ? "text-orange-500"
                    : job.priority === "MEDIUM"
                    ? "text-yellow-600"
                    : "text-green-600"
                }`}
              >
                {job.priority}
              </td>
              <td className="border px-4 py-2">{job.status}</td>
              <td className="border px-4 py-2">{job.assignedTo}</td>
              <td className="border px-4 py-2">
                {new Date(job.reportedDate).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


export default JobCardTable;
