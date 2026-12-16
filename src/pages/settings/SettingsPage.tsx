import React from 'react';
import { RotateCcw } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';

export const SettingsPage: React.FC = () => {
  const { currentUser, resetDemoData } = usePharma();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">System Settings</h1>
        <p className="text-xs text-[#718079] mt-0.5">Manage demonstration profile, display preferences, and sample data.</p>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] p-6 space-y-4 text-xs">
        <h2 className="text-sm font-semibold text-[#26342F]">Active Demo Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><span className="text-[#718079] block">Name</span><span className="font-medium text-[#26342F]">{currentUser.name}</span></div>
          <div><span className="text-[#718079] block">Role</span><span className="font-medium text-[#26342F]">{currentUser.roleTitle}</span></div>
          <div><span className="text-[#718079] block">Department</span><span className="font-medium text-[#26342F]">{currentUser.department}</span></div>
          <div><span className="text-[#718079] block">Theme</span><span className="font-medium text-[#315F55]">PharmaCore Clinical Light (Default)</span></div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-[#26342F]">Reset Demonstration Data</h2>
          <p className="text-xs text-[#718079] mt-0.5">Restore all batches, QC tests, deviations, and audit logs to initial state.</p>
        </div>
        <button
          onClick={resetDemoData}
          className="px-4 py-2 text-xs font-medium text-[#994642] bg-[#FBEEED] hover:bg-[#ECC8C6]/50 border border-[#ECC8C6] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Demo State
        </button>
      </div>
    </div>
  );
};
