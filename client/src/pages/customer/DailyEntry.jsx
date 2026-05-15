import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaPlus, FaCalendarAlt, FaShoppingCart, FaBell, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const DailyEntry = () => {
  const [form, setForm] = useState({ date: '', milkQty: 0, curdQty: 0, paneerQty: 0 });
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await api.get('/entries/user');
        setEntries(res.data);
      } catch (err) {
        console.error('Error fetching entries:', err);
        setEntries([]);
      }
    };
    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');
    try {
      await api.post('/entries', form);
      setMessage('Daily entry submitted successfully. It will be reviewed by admin shortly.');
      setForm({ date: '', milkQty: 0, curdQty: 0, paneerQty: 0 });
      const res = await api.get('/entries/user');
      setEntries(res.data);
    } catch (err) {
      console.error('Error submitting entry:', err);
      setError('Unable to submit your entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name.includes('Qty') ? parseFloat(value) || 0 : value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Daily Milk Entry</h1>
        <p className="text-gray-600">Submit your daily dairy delivery details for admin review.</p>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-indigo-600">
          <h2 className="text-xl font-bold text-white flex items-center">
            <FaPlus className="w-5 h-5 mr-2" />
            Add New Daily Entry
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          {message && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
              {message}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <div className="mt-1 relative">
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                <FaCalendarAlt className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label htmlFor="milkQty" className="block text-sm font-medium text-gray-700">
                  Milk Quantity (L)
                </label>
                <input
                  type="number"
                  name="milkQty"
                  id="milkQty"
                  min="0"
                  step="0.1"
                  value={form.milkQty}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="curdQty" className="block text-sm font-medium text-gray-700">
                  Curd Quantity (Kg)
                </label>
                <input
                  type="number"
                  name="curdQty"
                  id="curdQty"
                  min="0"
                  step="0.1"
                  value={form.curdQty}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="paneerQty" className="block text-sm font-medium text-gray-700">
                  Paneer Quantity (Kg)
                </label>
                <input
                  type="number"
                  name="paneerQty"
                  id="paneerQty"
                  min="0"
                  step="0.1"
                  value={form.paneerQty}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-6 py-3 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <FaPlus className="w-5 h-5 mr-2" />
              {loading ? 'Submitting...' : 'Submit Entry'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Your Recent Entries</h2>
          <span className="inline-flex items-center rounded-full bg-indigo-100 text-indigo-800 px-3 py-1 text-sm font-medium">
            {entries.length} submissions
          </span>
        </div>
        <div className="divide-y divide-gray-200">
          {entries.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No entries submitted yet. Submit your first daily delivery above.
            </div>
          ) : (
            entries.map((entry) => (
              <div key={entry._id} className="p-6 space-y-3 sm:flex sm:items-center sm:justify-between sm:space-y-0 sm:space-x-4">
                <div className="min-w-0">
                  <div className="flex items-center text-sm text-gray-500">
                    <FaCalendarAlt className="w-4 h-4 mr-2" />
                    <span>{new Date(entry.date).toLocaleDateString()}</span>
                  </div>
                  <div className="mt-2 text-sm text-gray-700">
                    Milk: {entry.milkQty} L · Curd: {entry.curdQty} Kg · Paneer: {entry.paneerQty} Kg
                  </div>
                </div>
                <div className="flex flex-col sm:items-end">
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold text-white bg-indigo-600">
                    {entry.status === 'approved' ? (
                      <><FaCheckCircle className="w-4 h-4 mr-2" />Approved</>
                    ) : entry.status === 'rejected' ? (
                      <><FaTimesCircle className="w-4 h-4 mr-2" />Rejected</>
                    ) : (
                      <><FaBell className="w-4 h-4 mr-2" />Pending</>
                    )}
                  </div>
                  {entry.notification && (
                    <div className="mt-2 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2 whitespace-pre-line">
                      {entry.notification}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyEntry;
