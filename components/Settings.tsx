import React, { useState } from 'react';
import { UserProfile, EmergencyContact } from '../types';
import { MOCK_CONTACTS } from '../constants';

interface SettingsProps {
  user: UserProfile;
  onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onLogout }) => {
  const [contacts, setContacts] = useState<EmergencyContact[]>(MOCK_CONTACTS);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="p-6 space-y-8 pb-24">
      <div className="flex justify-between items-center border-b border-slate-700 pb-4">
        <h2 className="text-2xl font-bold font-brand">Settings</h2>
        <button onClick={onLogout} className="text-red-500 font-semibold text-sm">Sign Out</button>
      </div>

      {/* Profile Section */}
      <section className="space-y-4">
        <h3 className="text-orange-500 uppercase tracking-wider text-sm font-bold">My Profile</h3>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <div className="space-y-3">
            <div>
              <label className="text-slate-400 text-xs">Full Name</label>
              <div className="font-semibold text-lg">{user.name}</div>
            </div>
            <div>
              <label className="text-slate-400 text-xs">Phone Number</label>
              <div className="font-semibold text-lg">{user.phone}</div>
            </div>
            <div>
              <label className="text-slate-400 text-xs">Email</label>
              <div className="font-semibold text-lg">{user.email}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
            <h3 className="text-orange-500 uppercase tracking-wider text-sm font-bold">Emergency Contacts</h3>
            <button className="text-sm bg-slate-800 px-3 py-1 rounded text-slate-300">+ Add</button>
        </div>
        
        <div className="space-y-3">
          {contacts.map(contact => (
            <div key={contact.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
              <div>
                <div className="font-bold text-white">{contact.name}</div>
                <div className="text-sm text-slate-400">{contact.relation} • {contact.phone}</div>
              </div>
              <button className="text-slate-500 hover:text-red-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* App Info */}
      <div className="text-center text-slate-600 text-xs pt-8">
        <p>AeroAbantu v1.0.0 (Prototype)</p>
        <p>Dev Mode: Voice trigger active</p>
      </div>
    </div>
  );
};

export default Settings;