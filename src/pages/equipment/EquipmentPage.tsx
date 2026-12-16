import React, { useState } from 'react';
import { CalendarPlus, Trash2, AlertCircle } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';

export const EquipmentPage: React.FC = () => {
  const { equipment, bookings, createEquipmentBooking, cancelEquipmentBooking, currentUser } = usePharma();
  const [modalOpen, setModalOpen] = useState(false);

  const [equipmentId, setEquipmentId] = useState(equipment[0]?.id ?? 'HPLC-001');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-17');
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('16:00');
  const [errorMsg, setErrorMsg] = useState('');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const res = createEquipmentBooking({
      equipmentId,
      title: title || 'Analytical Run',
      bookedBy: currentUser.name,
      date,
      startTime,
      endTime,
    });
    if (!res.ok) {
      setErrorMsg(res.error || 'Booking failed.');
      return;
    }
    setModalOpen(false);
    setTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Equipment & Laboratory Scheduling</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Monitor instrument qualification, calibration due dates, and reserve laboratory time slots.
          </p>
        </div>
        <button
          onClick={() => {
            setErrorMsg('');
            setModalOpen(true);
          }}
          className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <CalendarPlus className="w-4 h-4" /> Book Equipment
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Equipment ID</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Calibration Due</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {equipment.map((eq) => (
                <tr key={eq.id} className="hover:bg-[#F5F7F5]">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{eq.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{eq.name}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{eq.location}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{eq.calibrationDue}</td>
                  <td className="py-3.5 px-5"><StatusBadge label={eq.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheduled Bookings */}
      <div className="bg-white rounded-xl border border-[#E4EAE5] p-5 space-y-3">
        <h2 className="text-sm font-semibold text-[#26342F]">Scheduled Reservations</h2>
        <div className="divide-y divide-[#E4EAE5] text-xs">
          {bookings.map((bk) => (
            <div key={bk.id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono font-semibold text-[#315F55] mr-2">{bk.equipmentId}</span>
                <span className="font-medium text-[#26342F]">{bk.title}</span>
                <span className="block text-[11px] text-[#718079] mt-0.5">
                  {bk.date} • {bk.startTime}–{bk.endTime} • Reserved by {bk.bookedBy}
                </span>
              </div>
              <button
                onClick={() => cancelEquipmentBooking(bk.id)}
                className="p-1.5 text-[#718079] hover:text-[#B85E59] rounded-lg"
                title="Cancel reservation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Schedule Equipment">
        <form onSubmit={handleBook} className="space-y-3 text-xs">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-[#FBEEED] border border-[#ECC8C6] text-[#994642] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Select Instrument / Equipment</label>
            <select value={equipmentId} onChange={(e) => setEquipmentId(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
              {equipment.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.id} — {eq.name} ({eq.status})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Activity / Test Title</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" placeholder="e.g., Assay Run — BTH-2026-1042" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Start</label>
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">End</label>
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-[#E4EAE5] rounded-lg text-[#718079]">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium">Confirm Booking</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
