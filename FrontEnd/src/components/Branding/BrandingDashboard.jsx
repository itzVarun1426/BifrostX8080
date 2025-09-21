import { useState } from "react";
import BrandingTable from "./BrandingTable";
import BrandingForm from "./BrandingForm";
import { brandingSampleData } from "../data/brandingSampleData";
import brandingLogs from "../data/brandingExposureSampleData";
import BrandingExposureTable from "./BrandingExposureTable";

function BrandingDashboard() {
 const [assignments, setAssignments] = useState(
  brandingSampleData.map(d => ({
    trainNumber: d.train.trainNumber,
    advertiserName: d.brandingContract.advertiserName,
    condition: d.condition,
    status: d.status,
    totalHoursExposed: d.totalHoursExposed,
    totalMileageExposed: d.totalMileageExposed,
  }))
);


  // Function to add new assignment from form
  const addAssignment = (newAssignment) => {
    setAssignments([...assignments, newAssignment]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">KMRL Branding Dashboard</h1>
      
    {/* Form */}
    <BrandingForm onAdd={addAssignment} />

    {/* Table */}
    <BrandingTable assignments={assignments} />
    
    {/* Branding Exposure Logs Table */}
    <BrandingExposureTable logs={brandingLogs.sampleData} />


    </div>
  );
}

export default BrandingDashboard;
