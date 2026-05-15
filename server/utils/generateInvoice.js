const jsPDF = require('jspdf');

const generateInvoice = (entries, user) => {
  const doc = new jsPDF();
  doc.text('Invoice', 10, 10);
  doc.text(`Customer: ${user.name}`, 10, 20);
  let y = 30;
  entries.forEach(entry => {
    doc.text(`Date: ${entry.date}, Amount: ${entry.totalAmount}`, 10, y);
    y += 10;
  });
  return doc.output('datauristring');
};

module.exports = generateInvoice;