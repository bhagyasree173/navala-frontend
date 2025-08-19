import apiService from '../services/api.service';
import React, { useState } from 'react';

const ConsentForm = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    dateOfBirth: '',
    consentType: 'general',
    consentDetails: '',
    signature: '',
    witnessName: '',
    witnessSignature: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const consentTypes = [
    {
      id: 'general',
      title: 'General Medical Consent',
      description: 'Consent for general medical treatment and procedures',
    },
    {
      id: 'surgery',
      title: 'Surgery Consent',
      description: 'Consent for surgical procedures',
    },
    {
      id: 'anesthesia',
      title: 'Anesthesia Consent',
      description: 'Consent for anesthesia administration',
    },
    {
      id: 'research',
      title: 'Research Participation Consent',
      description: 'Consent for participation in medical research studies',
    },
    {
      id: 'other',
      title: 'Other',
      description: 'Other type of consent',
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    // Validate all fields
    for (const key of Object.keys(formData)) {
      if (!formData[key]) {
        setError('Please fill in all required fields.');
        setIsSubmitting(false);
        return;
      }
    }
    try {
      await apiService.createConsent(formData);
      setFormData({
        patientName: '',
        dateOfBirth: '',
        consentType: 'general',
        consentDetails: '',
        signature: '',
        witnessName: '',
        witnessSignature: '',
        date: new Date().toISOString().split('T')[0],
      });
    } catch (err) {
      setError(err.message || 'Failed to submit consent form');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedConsent = consentTypes.find(
    (type) => type.id === formData.consentType
  );

  return (
    <div className="" style={{ background: '#E7F1FE' }}>
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900">Consent Forms</h1>
          <p className="mt-1 text-sm text-gray-600">
            Review and sign consent forms for medical treatment and services
          </p>
        </div>

        {/* Consent Form */}
        <div className="mt-6 px-4 sm:px-0">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-white shadow sm:rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="space-y-6">
                  {/* Consent Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Select Consent Type
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {consentTypes.map((type) => (
                        <div
                          key={type.id}
                          className={`relative rounded-lg border p-4 cursor-pointer ${
                            formData.consentType === type.id
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-300'
                          }`}
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              consentType: type.id,
                            }))
                          }
                        >
                          <div className="flex items-center">
                            <input
                              type="radio"
                              name="consentType"
                              value={type.id}
                              checked={formData.consentType === type.id}
                              onChange={handleInputChange}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                            />
                            <div className="ml-3">
                              <h3 className="text-sm font-medium text-gray-900">
                                {type.title}
                              </h3>
                              <p className="text-sm text-gray-500">
                                {type.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="grid grid-cols-6 gap-6">
                    <div className="col-span-6 sm:col-span-3">
                      <label
                        htmlFor="patientName"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Patient Name
                      </label>
                      <input
                        type="text"
                        name="patientName"
                        id="patientName"
                        value={formData.patientName}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      />
                    </div>

                    <div className="col-span-6 sm:col-span-3">
                      <label
                        htmlFor="dateOfBirth"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        id="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Consent Details */}
                  <div>
                    <label
                      htmlFor="consentDetails"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Consent Details
                    </label>
                    <textarea
                      name="consentDetails"
                      id="consentDetails"
                      rows={3}
                      value={formData.consentDetails}
                      onChange={handleInputChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>

                  {/* Signature */}
                  <div>
                    <label
                      htmlFor="signature"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Electronic Signature
                    </label>
                    <input
                      type="text"
                      name="signature"
                      id="signature"
                      value={formData.signature}
                      onChange={handleInputChange}
                      required
                      placeholder="Type your full name to sign"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>

                  {/* Witness Name */}
                  <div>
                    <label
                      htmlFor="witnessName"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Witness Name
                    </label>
                    <input
                      type="text"
                      name="witnessName"
                      id="witnessName"
                      value={formData.witnessName}
                      onChange={handleInputChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>

                  {/* Witness Signature */}
                  <div>
                    <label
                      htmlFor="witnessSignature"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Witness Signature
                    </label>
                    <input
                      type="text"
                      name="witnessSignature"
                      id="witnessSignature"
                      value={formData.witnessSignature}
                      onChange={handleInputChange}
                      required
                      placeholder="Type witness full name to sign"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      id="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    />
                  </div>

                  {/* Error Message */}
                  {error && <div className="text-red-600 text-sm">{error}</div>}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Consent'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConsentForm; 