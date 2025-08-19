import React from 'react';

const VitalsCard = ({ vitals }) => {
  const vitalSigns = [
    { label: 'Blood Pressure', value: vitals?.bloodPressure || 'N/A', unit: 'mmHg' },
    { label: 'Heart Rate', value: vitals?.heartRate || 'N/A', unit: 'bpm' },
    { label: 'Temperature', value: vitals?.temperature || 'N/A', unit: '°F' },
    { label: 'Respiratory Rate', value: vitals?.respiratoryRate || 'N/A', unit: '/min' },
    { label: 'Oxygen Saturation', value: vitals?.oxygenSaturation || 'N/A', unit: '%' },
    { label: 'Weight', value: vitals?.weight || 'N/A', unit: 'lbs' },
    { label: 'Height', value: vitals?.height || 'N/A', unit: 'in' },
    { label: 'BMI', value: vitals?.bmi || 'N/A', unit: '' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Vital Signs</h2>
        <span className="text-sm text-gray-500">
          Last updated: {vitals?.lastUpdated || 'N/A'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {vitalSigns.map((vital) => (
          <div
            key={vital.label}
            className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:bg-gray-100 transition-colors duration-200"
          >
            <h3 className="text-sm font-medium text-gray-700">{vital.label}</h3>
            <div className="mt-1 flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">{vital.value}</p>
              {vital.unit && (
                <p className="ml-1 text-sm text-gray-500">{vital.unit}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {vitals?.notes && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-sm font-medium text-gray-900 mb-2">Notes</h3>
          <p className="text-sm text-gray-700 leading-relaxed">{vitals.notes}</p>
        </div>
      )}
    </div>
  );
};

export default VitalsCard; 