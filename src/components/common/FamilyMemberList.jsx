import React, { useState } from 'react';
import FamilyMemberForm from './FamilyMemberForm';

const relations = ['self', 'mother', 'father', 'spouse', 'child', 'other'];
const genders = ['male', 'female', 'other'];

const FamilyMemberList = ({ familyMembers, onEdit, onDelete, editingId, onEditSave, onEditCancel, loading }) => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({});

  const startEdit = (fm) => {
    setEditForm({ ...fm });
    onEdit(fm.id);
    setEditModalOpen(true);
  };

  const handleEditSave = (form) => {
    onEditSave({ ...editForm, ...form, id: editForm.id });
    setEditModalOpen(false);
  };

  const handleEditCancel = () => {
    onEditCancel();
    setEditModalOpen(false);
  };

  if (!familyMembers || familyMembers.length === 0) {
    return <div className="text-gray-500">No family members added yet.</div>;
  }
  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-lg shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Relation</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date of Birth</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Gender</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Phone</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {familyMembers.map((fm, idx) => (
            <tr key={fm.id} className={idx % 2 === 0 ? 'bg-gray-50 hover:bg-blue-50 transition' : 'hover:bg-blue-50 transition'}>
              <td className="px-4 py-2 whitespace-nowrap font-medium text-gray-900">{fm.name}</td>
              <td className="px-4 py-2 whitespace-nowrap capitalize">{fm.relation}</td>
              <td className="px-4 py-2 whitespace-nowrap">{fm.dateOfBirth || '-'}</td>
              <td className="px-4 py-2 whitespace-nowrap capitalize">{fm.gender || '-'}</td>
              <td className="px-4 py-2 whitespace-nowrap">{fm.phone || '-'}</td>
              <td className="px-4 py-2 whitespace-nowrap flex gap-2">
                <button onClick={() => startEdit(fm)} className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition">Edit</button>
                <button onClick={() => onDelete(fm.id)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition" disabled={loading}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Edit Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
              onClick={handleEditCancel}
            >
              &times;
            </button>
            <h2 className="text-lg font-semibold mb-4">Edit Family Member</h2>
            <FamilyMemberForm
              initialValues={editForm}
              onSubmit={handleEditSave}
              loading={loading}
              onCancel={handleEditCancel}
              submitLabel="Save Changes"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FamilyMemberList; 