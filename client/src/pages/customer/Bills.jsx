import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { FaFileInvoice, FaDownload, FaEye, FaCalendarAlt, FaRupeeSign } from 'react-icons/fa';

const Bills = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await api.get('/entries/user');
        setBills(res.data);
      } catch (error) {
        console.error('Error fetching bills:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, []);

  const handleDownloadInvoice = (billId) => {
    // Placeholder for PDF download functionality
    alert('Invoice download feature will be implemented soon!');
  };

  const handleViewInvoice = (billId) => {
    // Placeholder for invoice view functionality
    alert('Invoice view feature will be implemented soon!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Bills</h1>
        <p className="text-gray-600">View and download your order invoices</p>
      </div>

      <div className="space-y-4">
        {bills.length > 0 ? (
          bills.map((bill) => (
            <div key={bill._id} className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <FaFileInvoice className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">Invoice #{bill._id.slice(-6)}</h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <FaCalendarAlt className="w-4 h-4 mr-1" />
                        {new Date(bill.date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900 flex items-center">
                      <FaRupeeSign className="w-4 h-4 mr-1" />
                      {bill.totalAmount}
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
                      bill.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {bill.status}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-500">Milk</div>
                    <div className="text-lg font-semibold text-gray-900">{bill.milkQty} L</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-500">Curd</div>
                    <div className="text-lg font-semibold text-gray-900">{bill.curdQty} kg</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-500">Paneer</div>
                    <div className="text-lg font-semibold text-gray-900">{bill.paneerQty} kg</div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleViewInvoice(bill._id)}
                    className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <FaEye className="w-4 h-4 mr-2" />
                    View Invoice
                  </button>
                  <button
                    onClick={() => handleDownloadInvoice(bill._id)}
                    className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <FaDownload className="w-4 h-4 mr-2" />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white shadow-lg rounded-lg p-12 text-center">
            <FaFileInvoice className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No bills found</h3>
            <p className="mt-1 text-sm text-gray-500">You haven't placed any orders yet.</p>
          </div>
        )}
      </div>

      {bills.length > 0 && (
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{bills.length}</div>
              <div className="text-sm text-gray-500">Total Orders</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ₹{bills.reduce((sum, bill) => sum + bill.totalAmount, 0)}
              </div>
              <div className="text-sm text-gray-500">Total Amount</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {bills.filter(bill => bill.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-500">Pending Payments</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bills;