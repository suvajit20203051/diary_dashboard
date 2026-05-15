export const calculateTotal = (milkQty, curdQty, paneerQty, prices) => {
  return milkQty * prices.milk + curdQty * prices.curd + paneerQty * prices.paneer;
};