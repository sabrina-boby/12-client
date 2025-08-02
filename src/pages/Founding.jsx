

import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import StripeWrapper from "../components/StripeWrapper";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Founding = () => {
  const { user } = useContext(AuthContext);
  const [funds, setFunds] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const fetchFunds = async (page = 1) => {
    const res = await axios.get(
      `https://assignment12-server-mocha.vercel.app/funds?page=${page}&limit=${pageSize}`
    );
    setFunds(res.data.funds);
    setTotalPages(Math.ceil(res.data.total / pageSize));
  };

  useEffect(() => {
    fetchFunds(currentPage);
  }, [currentPage]);

  const handleFund = async () => {
    await axios.post(
      "https://assignment12-server-mocha.vercel.app/fund",
      {
        amount,
        user: { name: user.displayName, email: user.email },
      },
      {
        headers: {
          Authorization: `Bearer ${user.accessToken}`,
        },
      }
    );
    fetchFunds(currentPage); // refresh data after posting
  };

  // Called from StripeWrapper on payment success
  const handleSuccess = () => {
    setIsOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Toast container to show toasts */}
      <ToastContainer position="top-right" autoClose={4000} />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Funding History</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Give Fund
        </button>
      </div>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left text-gray-600 uppercase">
            <tr>
              <th className="px-6 py-3">Donor Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Amount (৳)</th>
              <th className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {funds.map((fund) => (
              <tr key={fund._id} className="hover:bg-gray-50">
                <td className="px-6 py-3">{fund.name}</td>
                <td className="px-6 py-3">{fund.email}</td>
                <td className="px-6 py-3">{fund.amount}</td>
                <td className="px-6 py-3">
                  {new Date(fund.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex justify-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`px-3 py-1 rounded ${
              currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Modal */}
      <dialog
        className="h-screen w-screen bg-black/30 fixed inset-0"
        open={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <div className="flex items-center justify-center h-full">
          <div className="w-[350px] p-5 rounded-2xl bg-white">
            <label>Donation Amount (৳):</label>
            <input
              onChange={(e) => setAmount(e.target.value)}
              value={amount}
              className="border p-2 w-full"
              type="number"
              min={1}
            />
            <div className="py-4">
              <StripeWrapper
                handleRequest={handleFund}
                amount={amount}
                onSuccess={handleSuccess}
              />
            </div>
            <div className="flex justify-end p-4">
              <button
                onClick={() => setIsOpen(false)}
                className="bg-red-600 text-white p-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Founding;
