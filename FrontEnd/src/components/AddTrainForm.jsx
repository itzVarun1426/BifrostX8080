import React, { useState } from 'react';
import { Plus, Trash2, Save, Calendar, Clock, User, FileText, Wrench, Brush, Award } from 'lucide-react';

export default function AddTrainForm() {
  const [activeSection, setActiveSection] = useState('basic');
  const [formData, setFormData] = useState({
    // Basic Train Info
    trainId: '',
    trainNumber: '',
    trainsetId: '',
    
    // Fitness Certificates
    certificates: [{
      department: 'ROLLING_STOCK',
      issueDate: '',
      expiryDate: '',
      status: 'VALID',
      issuedBy: 'CHIEF_ROLLING_STOCK_ENGINEER',
      certificateNumber: '',
      remarks: '',
      inspectionDetails: '',
      approvedBy: '',
      lastInspectionDate: '',
      nextInspectionDue: '',
      complianceNotes: '',
      isRenewal: false,
      previousCertificateId: ''
    }],
    
    // Job Cards
    jobCards: [{
      jobCardId: '',
      assetComponent: '',
      workType: 'PREVENTIVE',
      priority: 'MEDIUM',
      status: 'WAPPR',
      reportedDate: '',
      targetCompletionDate: '',
      actualStart: '',
      actualEnd: '',
      summary: '',
      details: '',
      laborHoursLogged: 0,
      assignedTo: '',
      supervisorOverride: false
    }],
    
    // Branding Contracts
    brandingContracts: [{
      advertiserName: '',
      startDate: '',
      endDate: '',
      requiredHours: 0,
      brandingType: 'FULL_WRAP',
      brandingDescription: '',
      contractValue: 0,
      hourlyRate: 0,
      penaltyTerms: '',
      penaltyPercentage: 0,
      minimumDailyHours: 0,
      minimumWeeklyHours: 0,
      slaRequirements: '',
      creativeContent: '',
      placementInstructions: '',
      contactPerson: '',
      contactEmail: '',
      contactPhone: '',
      contractStatus: 'ACTIVE'
    }],
    
    // Cleaning Tasks
    cleaningTasks: [{
      taskId: '',
      bayId: '',
      cleaningType: 'INTERIOR',
      scheduledStart: '',
      scheduledEnd: '',
      actualStart: '',
      actualEnd: '',
      status: 'SCHEDULED',
      assignedTeamId: '',
      supervisorOverride: false,
      remarks: ''
    }]
  });

  const handleInputChange = (section, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleBasicInfoChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addItem = (section) => {
    const templates = {
      certificates: {
        department: 'ROLLING_STOCK',
        issueDate: '',
        expiryDate: '',
        status: 'VALID',
        issuedBy: 'CHIEF_ROLLING_STOCK_ENGINEER',
        certificateNumber: '',
        remarks: '',
        inspectionDetails: '',
        approvedBy: '',
        lastInspectionDate: '',
        nextInspectionDue: '',
        complianceNotes: '',
        isRenewal: false,
        previousCertificateId: ''
      },
      jobCards: {
        jobCardId: '',
        assetComponent: '',
        workType: 'PREVENTIVE',
        priority: 'MEDIUM',
        status: 'WAPPR',
        reportedDate: '',
        targetCompletionDate: '',
        actualStart: '',
        actualEnd: '',
        summary: '',
        details: '',
        laborHoursLogged: 0,
        assignedTo: '',
        supervisorOverride: false
      },
      brandingContracts: {
        advertiserName: '',
        startDate: '',
        endDate: '',
        requiredHours: 0,
        brandingType: 'FULL_WRAP',
        brandingDescription: '',
        contractValue: 0,
        hourlyRate: 0,
        penaltyTerms: '',
        penaltyPercentage: 0,
        minimumDailyHours: 0,
        minimumWeeklyHours: 0,
        slaRequirements: '',
        creativeContent: '',
        placementInstructions: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        contractStatus: 'ACTIVE'
      },
      cleaningTasks: {
        taskId: '',
        bayId: '',
        cleaningType: 'INTERIOR',
        scheduledStart: '',
        scheduledEnd: '',
        actualStart: '',
        actualEnd: '',
        status: 'SCHEDULED',
        assignedTeamId: '',
        supervisorOverride: false,
        remarks: ''
      }
    };

    setFormData(prev => ({
      ...prev,
      [section]: [...prev[section], templates[section]]
    }));
  };

  const removeItem = (section, index) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);
    alert('Train data submitted successfully!');
  };

  const sections = [
    { id: 'basic', name: 'Basic Info', icon: FileText },
    { id: 'certificates', name: 'Fitness Certificates', icon: Award },
    { id: 'jobCards', name: 'Job Cards', icon: Wrench },
    { id: 'brandingContracts', name: 'Branding Contracts', icon: FileText },
    { id: 'cleaningTasks', name: 'Cleaning Tasks', icon: Brush }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Train</h1>
          <p className="text-gray-600">Complete train registration with all operational parameters</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Navigation Tabs */}
          <div className="bg-white rounded-lg shadow-lg p-2">
            <div className="flex flex-wrap gap-2">
              {sections.map((section) => {
                const IconComponent = section.icon;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <IconComponent size={16} />
                    {section.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Basic Information Section */}
          {activeSection === 'basic' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="text-blue-600" size={24} />
                Basic Train Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Train ID *
                  </label>
                  <input
                    type="number"
                    value={formData.trainId}
                    onChange={(e) => handleBasicInfoChange('trainId', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Train Number *
                  </label>
                  <input
                    type="text"
                    value={formData.trainNumber}
                    onChange={(e) => handleBasicInfoChange('trainNumber', e.target.value)}
                    placeholder="e.g., KMRL-005"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trainset ID *
                  </label>
                  <input
                    type="text"
                    value={formData.trainsetId}
                    onChange={(e) => handleBasicInfoChange('trainsetId', e.target.value)}
                    placeholder="e.g., TS-05"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Fitness Certificates Section */}
          {activeSection === 'certificates' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Award className="text-green-600" size={24} />
                  Fitness Certificates
                </h2>
                <button
                  type="button"
                  onClick={() => addItem('certificates')}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  <Plus size={16} />
                  Add Certificate
                </button>
              </div>

              {formData.certificates.map((cert, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Certificate #{index + 1}</h3>
                    {formData.certificates.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem('certificates', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                      <select
                        value={cert.department}
                        onChange={(e) => handleInputChange('certificates', index, 'department', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="ROLLING_STOCK">Rolling Stock</option>
                        <option value="SIGNALLING">Signalling</option>
                        <option value="TELECOM">Telecom</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Certificate Number</label>
                      <input
                        type="text"
                        value={cert.certificateNumber}
                        onChange={(e) => handleInputChange('certificates', index, 'certificateNumber', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={cert.status}
                        onChange={(e) => handleInputChange('certificates', index, 'status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="VALID">Valid</option>
                        <option value="EXPIRED">Expired</option>
                        <option value="PENDING">Pending</option>
                        <option value="REVOKED">Revoked</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
                      <input
                        type="date"
                        value={cert.issueDate}
                        onChange={(e) => handleInputChange('certificates', index, 'issueDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                      <input
                        type="date"
                        value={cert.expiryDate}
                        onChange={(e) => handleInputChange('certificates', index, 'expiryDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Issued By</label>
                      <select
                        value={cert.issuedBy}
                        onChange={(e) => handleInputChange('certificates', index, 'issuedBy', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="CHIEF_ROLLING_STOCK_ENGINEER">Chief Rolling Stock Engineer</option>
                        <option value="CHIEF_SIGNAL_TELECOM_ENGINEER">Chief Signal Telecom Engineer</option>
                        <option value="CHIEF_TELECOM_ENGINEER">Chief Telecom Engineer</option>
                        <option value="DIVISIONAL_RAILWAY_MANAGER_TECHNICAL">DRM Technical</option>
                        <option value="DIVISIONAL_RAILWAY_MANAGER_OPERATIONS">DRM Operations</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                    <textarea
                      value={cert.remarks}
                      onChange={(e) => handleInputChange('certificates', index, 'remarks', e.target.value)}
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Job Cards Section */}
          {activeSection === 'jobCards' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Wrench className="text-orange-600" size={24} />
                  Job Cards
                </h2>
                <button
                  type="button"
                  onClick={() => addItem('jobCards')}
                  className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                >
                  <Plus size={16} />
                  Add Job Card
                </button>
              </div>

              {formData.jobCards.map((job, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Job Card #{index + 1}</h3>
                    {formData.jobCards.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem('jobCards', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Job Card ID</label>
                      <input
                        type="text"
                        value={job.jobCardId}
                        onChange={(e) => handleInputChange('jobCards', index, 'jobCardId', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Asset Component</label>
                      <input
                        type="text"
                        value={job.assetComponent}
                        onChange={(e) => handleInputChange('jobCards', index, 'assetComponent', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Work Type</label>
                      <select
                        value={job.workType}
                        onChange={(e) => handleInputChange('jobCards', index, 'workType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="PREVENTIVE">Preventive</option>
                        <option value="CORRECTIVE">Corrective</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                      <select
                        value={job.priority}
                        onChange={(e) => handleInputChange('jobCards', index, 'priority', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="CRITICAL">Critical</option>
                        <option value="HIGH">High</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="LOW">Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={job.status}
                        onChange={(e) => handleInputChange('jobCards', index, 'status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="WAPPR">Waiting Approval</option>
                        <option value="INPRG">In Progress</option>
                        <option value="COMP">Completed</option>
                        <option value="CLOSED">Closed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                      <input
                        type="text"
                        value={job.assignedTo}
                        onChange={(e) => handleInputChange('jobCards', index, 'assignedTo', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
                    <textarea
                      value={job.summary}
                      onChange={(e) => handleInputChange('jobCards', index, 'summary', e.target.value)}
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Branding Contracts Section */}
          {activeSection === 'brandingContracts' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="text-purple-600" size={24} />
                  Branding Contracts
                </h2>
                <button
                  type="button"
                  onClick={() => addItem('brandingContracts')}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
                >
                  <Plus size={16} />
                  Add Contract
                </button>
              </div>

              {formData.brandingContracts.map((contract, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Contract #{index + 1}</h3>
                    {formData.brandingContracts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem('brandingContracts', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Advertiser Name</label>
                      <input
                        type="text"
                        value={contract.advertiserName}
                        onChange={(e) => handleInputChange('brandingContracts', index, 'advertiserName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Branding Type</label>
                      <select
                        value={contract.brandingType}
                        onChange={(e) => handleInputChange('brandingContracts', index, 'brandingType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="FULL_WRAP">Full Wrap</option>
                        <option value="PARTIAL_WRAP">Partial Wrap</option>
                        <option value="SIDE_PANEL">Side Panel</option>
                        <option value="DOOR_WRAP">Door Wrap</option>
                        <option value="INTERIOR_POSTERS">Interior Posters</option>
                        <option value="DIGITAL_DISPLAYS">Digital Displays</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contract Status</label>
                      <select
                        value={contract.contractStatus}
                        onChange={(e) => handleInputChange('brandingContracts', index, 'contractStatus', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="ACTIVE">Active</option>
                        <option value="PAUSED">Paused</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                      <input
                        type="date"
                        value={contract.startDate}
                        onChange={(e) => handleInputChange('brandingContracts', index, 'startDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                      <input
                        type="date"
                        value={contract.endDate}
                        onChange={(e) => handleInputChange('brandingContracts', index, 'endDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contract Value (₹)</label>
                      <input
                        type="number"
                        value={contract.contractValue}
                        onChange={(e) => handleInputChange('brandingContracts', index, 'contractValue', parseFloat(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Branding Description</label>
                    <textarea
                      value={contract.brandingDescription}
                      onChange={(e) => handleInputChange('brandingContracts', index, 'brandingDescription', e.target.value)}
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Cleaning Tasks Section */}
          {activeSection === 'cleaningTasks' && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Brush className="text-cyan-600" size={24} />
                  Cleaning Tasks
                </h2>
                <button
                  type="button"
                  onClick={() => addItem('cleaningTasks')}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 transition-colors"
                >
                  <Plus size={16} />
                  Add Task
                </button>
              </div>

              {formData.cleaningTasks.map((task, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">Task #{index + 1}</h3>
                    {formData.cleaningTasks.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem('cleaningTasks', index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Task ID</label>
                      <input
                        type="text"
                        value={task.taskId}
                        onChange={(e) => handleInputChange('cleaningTasks', index, 'taskId', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bay ID</label>
                      <input
                        type="text"
                        value={task.bayId}
                        onChange={(e) => handleInputChange('cleaningTasks', index, 'bayId', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cleaning Type</label>
                      <select
                        value={task.cleaningType}
                        onChange={(e) => handleInputChange('cleaningTasks', index, 'cleaningType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="INTERIOR">Interior</option>
                        <option value="EXTERIOR">Exterior</option>
                        <option value="DEEP_CLEAN">Deep Clean</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={task.status}
                        onChange={(e) => handleInputChange('cleaningTasks', index, 'status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="SCHEDULED">Scheduled</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="DONE">Done</option>
                        <option value="CANCELLED">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Scheduled Start</label>
                      <input
                        type="datetime-local"
                        value={task.scheduledStart}
                        onChange={(e) => handleInputChange('cleaningTasks', index, 'scheduledStart', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Team ID</label>
                      <input
                        type="text"
                        value={task.assignedTeamId}
                        onChange={(e) => handleInputChange('cleaningTasks', index, 'assignedTeamId', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                    <textarea
                      value={task.remarks}
                      onChange={(e) => handleInputChange('cleaningTasks', index, 'remarks', e.target.value)}
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Submit Button */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-center">
              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Save size={20} />
                Submit Train Data
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}