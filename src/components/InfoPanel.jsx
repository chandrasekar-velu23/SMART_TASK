import { useState } from 'react';
import { FaUser, FaEnvelope, FaBirthdayCake } from 'react-icons/fa'; // Correct: FaBirthdayCake

export default function InfoPanel({ user, onUpdateProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    birthDate: user?.personalInfo?.birthDate || '1990-01-01',
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setMessage({ type: 'error', text: 'Name and Email are required.' });
      return;
    }
    const result = onUpdateProfile({
        name: formData.name,
        email: formData.email,
        personalInfo: { birthDate: formData.birthDate }
    });
    if (result.success) {
      setMessage({ type: 'success', text: 'Profile updated!' });
      setIsEditing(false);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg mb-6">
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
      </div>
      <div className="p-6">
        {message.text && (
          <div className={`mb-4 p-3 rounded text-center text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message.text}
          </div>
        )}
        {!isEditing ? (
          <div className="space-y-4">
            <InfoRow icon={<FaUser className="text-gray-400" />} text={user?.name} />
            <InfoRow icon={<FaEnvelope className="text-gray-400" />} text={user?.email} />
            <InfoRow icon={<FaBirthdayCake className="text-gray-400" />} text={new Date(formData.birthDate).toLocaleDateString()} />
            <button
              onClick={() => { setIsEditing(true); setMessage({ type: '', text: '' }); }}
              className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <InputRow name="name" value={formData.name} onChange={handleChange} icon={<FaUser className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />} />
            <InputRow name="email" type="email" value={formData.email} onChange={handleChange} icon={<FaEnvelope className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />} />
            <InputRow name="birthDate" type="date" value={formData.birthDate} onChange={handleChange} icon={<FaBirthdayCake className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />} />
            <div className="flex gap-4 pt-2">
              <button type="submit" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition-colors">
                Save
              </button>
              <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-300 hover:bg-gray-400 text-black py-2 px-4 rounded">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// Helper sub-components for cleaner structure
const InfoRow = ({ icon, text }) => (
  <div className="flex items-center gap-4">
    {icon}
    <span className="text-gray-700">{text}</span>
  </div>
);

const InputRow = ({ name, value, onChange, icon, type = 'text' }) => (
  <div className="relative">
    {icon}
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="pl-10 p-2 border rounded w-full"
    />
  </div>
);