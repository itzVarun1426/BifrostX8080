import React from "react";

function CleaningTaskTable({ tasks }) {
  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-xl font-bold mb-4">Cleaning Tasks</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Task ID</th>
            <th className="border px-4 py-2">Train Number</th>
            <th className="border px-4 py-2">Bay ID</th>
            <th className="border px-4 py-2">Type</th>
            <th className="border px-4 py-2">Scheduled Start</th>
            <th className="border px-4 py-2">Scheduled End</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Team</th>
            <th className="border px-4 py-2">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.taskId} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{task.taskId}</td>
              <td className="border px-4 py-2">{task.train.trainNumber}</td>
              <td className="border px-4 py-2">{task.bayId}</td>
              <td className="border px-4 py-2">{task.cleaningType}</td>
              <td className="border px-4 py-2">{task.scheduledStart}</td>
              <td className="border px-4 py-2">{task.scheduledEnd}</td>
              <td className="border px-4 py-2">{task.status}</td>
              <td className="border px-4 py-2">{task.assignedTeamId}</td>
              <td className="border px-4 py-2">{task.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CleaningTaskTable;
