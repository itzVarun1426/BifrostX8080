import React from "react";

function BrandingExposureTable({ logs }) {
  return (
    <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-4">
      <h2 className="text-2xl font-semibold mb-4">Branding Exposure Logs</h2>
      <table className="min-w-full border border-gray-300 divide-y divide-gray-200">
        <thead className="bg-gray-100 border-b border-gray-300">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-r border-gray-300">Train Assignment</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-r border-gray-300">Date</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-r border-gray-300">Hours Exposed</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-r border-gray-300">Mileage</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-r border-gray-300">Service Type</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-r border-gray-300">Exposure Quality</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Remarks</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {logs.map((log, index) => (
            <tr
              key={log.logId}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              <td className="px-4 py-2 text-sm text-gray-800 border-r border-gray-300">{log.trainBrandingAssignment.assignmentId}</td>
              <td className="px-4 py-2 text-sm text-gray-800 border-r border-gray-300">{log.logDate}</td>
              <td className="px-4 py-2 text-sm text-gray-800 border-r border-gray-300">{log.hoursExposed}</td>
              <td className="px-4 py-2 text-sm text-gray-800 border-r border-gray-300">{log.mileageCovered}</td>
              <td className="px-4 py-2 text-sm text-gray-800 border-r border-gray-300">{log.serviceType}</td>
              <td className="px-4 py-2 text-sm text-gray-800 border-r border-gray-300">{log.exposureQuality}</td>
              <td className="px-4 py-2 text-sm text-gray-800">{log.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BrandingExposureTable;
