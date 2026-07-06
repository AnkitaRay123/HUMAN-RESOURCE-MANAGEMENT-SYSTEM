import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Badge, { statusColor } from '../../components/common/Badge';
import { Clock, Calendar } from 'lucide-react';

export default function MyAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  
  const fetchAttendance = async () => {
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('hrms_token');
      const res = await fetch('http://localhost:4000/api/attendance/my', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (data.success && data.data && data.data.records) {
        setAttendance(data.data.records);
      }
    } catch (err) {
      console.error("Error fetching attendance:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];
  const todayRecord = attendance.find(r => r.date === todayStr);
  const isCheckedIn = todayRecord && todayRecord.check_out === '--';
  const isCheckedOut = todayRecord && todayRecord.check_out !== '--';

  const handleAttendanceAction = async () => {
    if (isCheckedOut) return;
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('hrms_token');
      const endpoint = isCheckedIn ? 'checkout' : 'checkin';
      const res = await fetch(`http://localhost:4000/api/attendance/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (data.success) {
        await fetchAttendance();
      } else {
        alert(data.message || "Failed to perform action");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">My Attendance</h1>
          <p className="text-gray-500 dark:text-gray-400">View your daily logs and check-in times.</p>
        </div>
        <button 
          onClick={handleAttendanceAction}
          disabled={actionLoading || isCheckedOut}
          className={`flex items-center gap-2 text-white px-5 py-2.5 rounded-xl font-medium transition-colors ${
            isCheckedOut 
              ? 'bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
              : isCheckedIn 
                ? 'bg-rose-600 hover:bg-rose-700' 
                : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          <Clock className="w-4 h-4" /> 
          {actionLoading 
            ? 'Processing...' 
            : isCheckedOut 
              ? 'Checked Out Today' 
              : isCheckedIn 
                ? 'Web Check-out' 
                : 'Web Check-in'}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Date</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Check In</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Check Out</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Hours</th>
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500 dark:text-gray-400">Loading attendance data...</td>
                </tr>
              ) : attendance.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500 dark:text-gray-400">No attendance records found. Click Web Check-in to check in today!</td>
                </tr>
              ) : (
                attendance.map((record, i) => (
                  <tr key={i} className="hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-gray-200">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" /> {record.date}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{record.check_in}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{record.check_out}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-700 dark:text-gray-300">{record.hours}</td>
                    <td className="px-6 py-4"><Badge label={record.status} color={statusColor(record.status)} dot /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
