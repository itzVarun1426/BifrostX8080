
function BrandingTable({ assignments }) {
  return (
    <div className="mt-6">
      <h2 className="text-lg font-bold mb-2">Branding Assignments</h2>
      <table className="table-auto border-collapse border w-full text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-3 py-2">Train Number</th>
            <th className="border px-3 py-2">Advertiser</th>
            <th className="border px-3 py-2">Condition</th>
            <th className="border px-3 py-2">Status</th>
            <th className="border px-3 py-2">Total Hours</th>
            <th className="border px-3 py-2">Total Mileage</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((a, index) => (
            <tr key={index}>
              <td className="border px-3 py-2">{a.trainNumber}</td>
              <td className="border px-3 py-2">{a.advertiserName}</td>
              <td className="border px-3 py-2">{a.condition}</td>
              <td className="border px-3 py-2">{a.status}</td>
              <td className="border px-3 py-2">{a.totalHoursExposed}</td>
              <td className="border px-3 py-2">{a.totalMileageExposed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BrandingTable;
