import { useState, useEffect } from 'react';
import api from '../../api/axios';
import {
  FaPlus,
  FaCalculator,
  FaUser,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaComment,
  FaBell,
} from 'react-icons/fa';

const DailyEntries = () => {
  const [customers, setCustomers] = useState([]);
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({ userId: '', date: '', milkQty: 0, curdQty: 0, paneerQty: 0 });
  const [reviewComments, setReviewComments] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await api.get('/customers');
        setCustomers(res.data);
      } catch (error) {
        console.error('Error fetching customers:', error);
        setCustomers([]);
      }
    };

    const fetchEntries = async () => {
      try {
        const res = await api.get('/entries');
        setEntries(res.data);
      } catch (error) {
        console.error('Error fetching entries:', error);
        setEntries([]);
      }
    };

    fetchCustomers();
    fetchEntries();
  }, []);

  const calculateTotal = () => {
    const milkPrice = 50, curdPrice = 80, paneerPrice = 200;
    return (form.milkQty * milkPrice) + (form.curdQty * curdPrice) + (form.paneerQty * paneerPrice);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/entries', form);
      setSuccess('Entry added successfully!');
      setForm({ userId: '', date: '', milkQty: 0, curdQty: 0, paneerQty: 0 });
      const res = await api.get('/entries');
      setEntries(res.data);
    } catch (error) {
      setError('Failed to add entry. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (entryId, status) => {
    setError('');
    setSuccess('');
    try {
      const comment = reviewComments[entryId] || '';
      await api.put(`/entries/${entryId}`, { status, adminComment: comment });
      const res = await api.get('/entries');
      setEntries(res.data);
      setSuccess(`Entry ${status === 'approved' ? 'approved' : 'rejected'} successfully.`);
    } catch (error) {
      setError('Failed to update entry status.');
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name.includes('Qty') ? parseFloat(value) || 0 : value });
  };

  const handleReviewComment = (id, value) => {
    setReviewComments({ ...reviewComments, [id]: value });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Daily Entries</h1>
        <p className="text-gray-600">Record deliveries and review customer submissions.</p>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-green-600">
          <h2 className="text-xl font-bold text-white flex items-center">
            <FaPlus className="w-5 h-5 mr-2" />
            Add New Entry
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="userId" className="block text-sm font-medium text-gray-700">
                Select Customer *
              </label>
              <div className="mt-1 relative">
                <select
                  name="userId"
                  id="userId"
                  required
                  value={form.userId}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm pl-10"
                >
                  <option value="">Choose a customer</option>
                  {customers.map((customer) => (
                    <option key={customer._id} value={customer._id}>
                      {customer.name}
                    </option>
                  ))}
                </select>
                <FaUser className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Date *
              </label>
              <div className="mt-1 relative">
                <input
                  type="date"
                  name="date"
                  id="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm pl-10"
                />
                <FaCalendarAlt className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="milkQty" className="block text-sm font-medium text-gray-700">
                Milk Quantity (Liters)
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
                placeholder="0.0"
              />
              <p className="mt-1 text-xs text-gray-500">₹50 per liter</p>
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
                placeholder="0.0"
              />
              <p className="mt-1 text-xs text-gray-500">₹80 per kg</p>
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
                placeholder="0.0"
              />
              <p className="mt-1 text-xs text-gray-500">₹200 per kg</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FaCalculator className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Total Amount:</span>
              </div>
              <span className="text-lg font-bold text-gray-900">₹{calculateTotal()}</span>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-6 py-3 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
            >
              <FaPlus className="w-5 h-5 mr-2" />
              {loading ? 'Adding Entry...' : 'Add Entry'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-indigo-600 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h2 className="text-xl font-bold">Pending Entries for Review</h2>
          <span className="inline-flex items-center rounded-full bg-white bg-opacity-20 px-3 py-1 text-sm font-medium">
            {entries.length} total
          </span>
        </div>
        <div className="divide-y divide-gray-200">
          {entries.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No entries found. Customer submissions will appear here.
            </div>
          ) : (
            entries.map((entry) => (
              <div key={entry._id} className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Customer</div>
                    <div className="font-semibold text-gray-900">{entry.userId?.name || 'Unknown'}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Date</div>
                    <div className="font-semibold text-gray-900">{new Date(entry.date).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Amount</div>
                    <div className="font-semibold text-gray-900">₹{entry.totalAmount}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-500">Milk</div>
                    <div className="font-semibold text-gray-900">{entry.milkQty} L</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-500">Curd</div>
                    <div className="font-semibold text-gray-900">{entry.curdQty} Kg</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-500">Paneer</div>
                    <div className="font-semibold text-gray-900">{entry.paneerQty} Kg</div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                  <div className="space-y-3">
                    <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-white ${entry.status === 'approved' ? 'bg-green-500' : entry.status === 'rejected' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                      {entry.status === 'approved' ? (
                        <><FaCheckCircle className="w-4 h-4 mr-2" />Approved</>
                      ) : entry.status === 'rejected' ? (
                        <><FaTimesCircle className="w-4 h-4 mr-2" />Rejected</>
                      ) : (
                        <><FaBell className="w-4 h-4 mr-2" />Pending</>
                      )}
                    </div>
                    {entry.notification && (
                      <div className="text-sm text-gray-600 bg-gray-50 rounded-lg px-4 py-3">
                        <FaComment className="inline mr-2 text-gray-500" />
                        {entry.notification}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <textarea
                      rows={2}
                      value={reviewComments[entry._id] || ''}
                      onChange={(e) => handleReviewComment(entry._id, e.target.value)}
                      placeholder="Add admin comment"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleReview(entry._id, 'approved')}
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReview(entry._id, 'rejected')}
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyEntries;
