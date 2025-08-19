import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { message } from 'antd';
import AddRecordForm from './patient-health/AddRecordForm';
import { API_ENDPOINTS } from '../../apiRoutes';

const LabResults = ({ userId }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Get auth token from localStorage
  const getAuthToken = () => {
    return localStorage.getItem('token');
  };

  // Configure axios with auth header
  const api = axios.create({
    headers: {
      'Authorization': `Bearer ${getAuthToken()}`
    }
  });

  const fetchLabResults = async () => {
    if (!userId) {
      console.error('No userId provided');
      message.error('User ID is required to fetch lab results');
      return;
    }

    try {
      setLoading(true);
      const response = await api.get(`${API_ENDPOINTS.LAB_RESULTS}/patient/${userId}`);
      if (response.data) {
        setResults(response.data);
      }
    } catch (error) {
      console.error('Error fetching lab results:', error);
      if (error.response) {
        message.error(error.response.data.message || 'Failed to fetch lab results');
      } else {
        message.error('Failed to fetch lab results');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchLabResults();
    }
  }, [userId]);

  const getResultStatus = (value, range) => {
    if (!value || !range) return 'normal';
    const [min, max] = range.split('-').map(Number);
    if (value < min) return 'low';
    if (value > max) return 'high';
    return 'normal';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'high':
        return 'text-red-600';
      case 'low':
        return 'text-yellow-600';
      default:
        return 'text-green-600';
    }
  };

  const handleAddLabResult = async (formData) => {
    if (!userId) {
      message.error('User ID is required');
      return;
    }

    try {
      const newResult = {
        ...formData,
        userId,
        date: formData.date || new Date().toISOString()
      };

      const response = await api.post(API_ENDPOINTS.LAB_RESULTS, newResult);
      if (response.data) {
        setResults(prevResults => [response.data, ...prevResults]);
        message.success('Lab result recorded successfully');
        setIsFormOpen(false);
      }
    } catch (error) {
      message.error('Failed to record lab result');
      console.error('Error saving lab result:', error);
    }
  };

  const handleDownload = async (resultId) => {
    try {
      const response = await api.get(`${API_ENDPOINTS.LAB_RESULTS}/${resultId}/download`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `lab-result-${resultId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      message.error('Failed to download lab result');
      console.error('Error downloading lab result:', error);
    }
  };

  const handleDownloadAll = async () => {
    try {
      const response = await api.get(`${API_ENDPOINTS.LAB_RESULTS}/patient/${userId}/download-all`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'all-lab-results.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      message.error('Failed to download all lab results');
      console.error('Error downloading all lab results:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Lab Results</h2>
        <div className="space-x-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={() => setIsFormOpen(true)}
          >
            Add Result
          </button>
          <button
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            onClick={handleDownloadAll}
          >
            Download All
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      ) : results.length === 0 ? (
        <p className="text-gray-500">No lab results found</p>
      ) : (
        <div className="space-y-6">
          {results.map((result) => (
            <div key={result.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {result.testName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Ordered by: {result.orderedBy}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(result.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Test
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Result
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Reference Range
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {result.tests.map((test) => {
                        const status = getResultStatus(test.value, test.referenceRange);
                        return (
                          <tr key={test.name}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {test.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {test.value} {test.unit}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {test.referenceRange}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`text-sm font-medium ${getStatusColor(
                                  status
                                )}`}
                              >
                                {status.toUpperCase()}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {result.notes && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500">Notes</p>
                  <p className="text-sm text-gray-900">{result.notes}</p>
                </div>
              )}

              <div className="mt-4 flex justify-end space-x-4">
                <button
                  className="text-sm text-blue-600 hover:text-blue-800"
                  onClick={() => handleDownload(result.id)}
                >
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddRecordForm
        type="lab-results"
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleAddLabResult}
      />
    </div>
  );
};

export default LabResults; 