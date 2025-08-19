import React, { useEffect, useState } from 'react';
import FamilyMemberForm from '../components/common/FamilyMemberForm';
import FamilyMemberList from '../components/common/FamilyMemberList';
import apiService from '../services/api.service';
import { toast } from 'react-toastify';

const FamilyMemberPage = () => {
  const [familyMembers, setFamilyMembers] = useState([]);
  const [familyLoading, setFamilyLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const fetchFamily = async () => {
      setFamilyLoading(true);
      try {
        const data = await apiService.getFamilyMembers();
        setFamilyMembers(data || []);
      } catch (e) {
        setFamilyMembers([]);
      } finally {
        setFamilyLoading(false);
      }
    };
    fetchFamily();
  }, []);

  const handleAddFamilyMember = async (form) => {
    setFamilyLoading(true);
    try {
      await apiService.addFamilyMember(form);
      toast.success('Family member added!');
      const data = await apiService.getFamilyMembers();
      setFamilyMembers(data || []);
      setShowAddModal(false); // Close modal on success
    } catch (e) {
      toast.error('Failed to add family member');
    } finally {
      setFamilyLoading(false);
    }
  };
  const handleEdit = (id) => setEditingId(id);
  const handleEditCancel = () => setEditingId(null);
  const handleEditSave = async (form) => {
    setFamilyLoading(true);
    try {
      await apiService.updateFamilyMember(form.id, form);
      toast.success('Family member updated!');
      const data = await apiService.getFamilyMembers();
      setFamilyMembers(data || []);
      setEditingId(null);
    } catch (e) {
      toast.error('Failed to update family member');
    } finally {
      setFamilyLoading(false);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this family member?')) return;
    setFamilyLoading(true);
    try {
      await apiService.deleteFamilyMember(id);
      toast.success('Family member deleted!');
      const data = await apiService.getFamilyMembers();
      setFamilyMembers(data || []);
    } catch (e) {
      toast.error('Failed to delete family member');
    } finally {
      setFamilyLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen py-6 sm:py-12 px-2 sm:px-4" style={{ backgroundColor: '#E4EFFE' }}>
      <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-blue-900 text-center">Manage Family Members</h1>
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-8 w-full max-w-3xl flex flex-col items-center">
        <button
          className="mb-8 px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-base sm:text-lg font-medium transition"
          onClick={() => setShowAddModal(true)}
        >
          Add Family Member
        </button>
        <FamilyMemberList
          familyMembers={familyMembers}
          onEdit={handleEdit}
          onDelete={handleDelete}
          editingId={editingId}
          onEditSave={handleEditSave}
          onEditCancel={handleEditCancel}
          loading={familyLoading}
        />
      </div>
      {/* Modal for adding family member */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 px-2 sm:px-0">
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
              onClick={() => setShowAddModal(false)}
            >
              &times;
            </button>
            <h2 className="text-lg sm:text-xl font-semibold mb-4">Add Family Member</h2>
            <FamilyMemberForm onAdd={handleAddFamilyMember} loading={familyLoading} />
          </div>
        </div>
      )}
    </div>
  );
};

export default FamilyMemberPage; 