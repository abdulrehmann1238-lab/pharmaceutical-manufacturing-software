import React from 'react';
import { Factory, Package, FlaskConical, ShieldCheck, FileCheck2, Settings2, ArrowRight } from 'lucide-react';
import { Modal } from '../common/Modal';
import { DEMO_USERS } from '../../data/mockData';
import type { RoleId } from '../../types';
import { usePharma } from '../../context/PharmaContext';

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (roleId: RoleId) => void;
}

const roleIcons: Record<RoleId, React.FC<{ className?: string }>> = {
  production_manager: Factory,
  warehouse_operator: Package,
  qc_analyst: FlaskConical,
  qa_manager: ShieldCheck,
  compliance_officer: FileCheck2,
  system_admin: Settings2,
};

export const RoleSelectionModal: React.FC<RoleSelectionModalProps> = ({
  isOpen,
  onClose,
  onSelectRole,
}) => {
  const { currentUser } = usePharma();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Select Demonstration Role"
      subtitle="Choose a preconfigured pharmaceutical role to explore PharmaCore. You can switch roles anytime."
      size="lg"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DEMO_USERS.map((user) => {
          const Icon = roleIcons[user.roleId];
          const isCurrent = currentUser.roleId === user.roleId;
          return (
            <button
              key={user.id}
              onClick={() => {
                onSelectRole(user.roleId);
                onClose();
              }}
              className={`group text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${
                isCurrent
                  ? 'border-[#315F55] bg-[#EDF4EF]/60 ring-1 ring-[#315F55]/20'
                  : 'border-[#E4EAE5] bg-white hover:border-[#54796E] hover:bg-[#F5F7F5]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#EDF4EF] text-[#315F55] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F0F3F1] text-[#54796E]">
                    {user.department}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#26342F] flex items-center justify-between">
                  {user.roleTitle}
                  <ArrowRight className="w-3.5 h-3.5 text-[#718079] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </h3>
                <p className="text-xs text-[#315F55] font-medium mt-0.5">{user.name}</p>
                <p className="text-xs text-[#718079] mt-1.5 leading-relaxed">{user.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
};
