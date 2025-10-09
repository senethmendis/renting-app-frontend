import React, { useEffect } from "react";
import { CheckBox, InputField, TextArea } from "../../components";
import { useParams } from "react-router-dom";
import { calculateBalance } from "../../helpers";
import { editItemService, getRentItemByIdService } from "../../service";
import { toast } from "react-toastify";

const EditRentingPage = () => {
  const { id: rentingId } = useParams();
  const UpdateNotify = () => toast.success("Item updated successfully!");

  const [formData, setFormData] = React.useState({
    name: "",
    amount: 0,
    balance: 0,
    paidAmount: 0,
    note: "",
    fullyPaid: false,
  });

  useEffect(() => {
    fetchRentItem();
  }, [rentingId]);

  const fetchRentItem = async () => {
    const response = await getRentItemByIdService(rentingId);
    setFormData(response.data);
  };

  useEffect(() => {
    const newBalance = calculateBalance(formData.amount, formData.paidAmount);
    setFormData((prevData) => ({
      ...prevData,
      balance: newBalance,
    }));
  }, [formData.amount, formData.paidAmount]);

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    if (name === "fullyPaid" && checked) {
      setFormData((prevData) => ({
        ...prevData,
        fullyPaid: true,
        paidAmount: prevData.amount,
      }));
      return;
    }
    if (name === "fullyPaid" && !checked) {
      setFormData((prevData) => ({
        ...prevData,
        fullyPaid: false,
        paidAmount: 0,
      }));
      return;
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: fieldValue,
    }));
  };

  const onFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await editItemService(rentingId, formData);
      console.log("Item added successfully:", response.data);
      if (response.status === 200) {
        UpdateNotify();
      }
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  const clearFrom = () => {
    setFormData({
      name: "",
      amount: 0,
      balance: 0,
      paidAmount: 0,
      note: "",
      fullyPaid: false,
    });
  };

  return (
    <div className="py-3 px-8">
      <form onSubmit={onFormSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className=" outline-1 outline-gray-300 rounded-lg p-6">
            <div className="mb-4 flex justify-between items-center">
              <h1 className="text-lg font-bold mb-4"> Edit Rent </h1>
              <CheckBox
                label={"Fully Paid"}
                name={"fullyPaid"}
                id={"fullyPaid"}
                onChange={handleFormChange}
                checked={formData.fullyPaid}
              />
            </div>
            <InputField
              label="Name"
              type="text"
              name="name"
              placeholder="Enter item name"
              onChange={handleFormChange}
              value={formData.name}
              required
            />

            <InputField
              label="Amount"
              type="number"
              name="amount"
              placeholder="Enter item amount"
              onChange={handleFormChange}
              value={formData.amount}
              required
            />
            <InputField
              label="Paid Amount"
              type="number"
              name="paidAmount"
              placeholder="Enter item amount"
              onChange={handleFormChange}
              value={formData.paidAmount}
              required
            />

            <InputField
              label="Balance"
              type="number"
              name="balance"
              placeholder="Enter item balance"
              onChange={handleFormChange}
              value={formData.balance}
              readOnly={true}
            />

            <TextArea
              label="Note"
              name="note"
              onChange={handleFormChange}
              rows={4}
              placeholder="Enter item note"
              value={formData.note}
              id="note"
            />

            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-md"
              >
                Update
              </button>
              <button
                type="reset"
                onClick={clearFrom}
                className="bg-gray-400 hover:bg-gray-400 text-white font-semibold py-2 px-4 rounded-md"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditRentingPage;
