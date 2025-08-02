// DonationRequestDetails.jsx

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const DonationRequestDetails = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState({
    name: "Sample User", // Replace with actual user data if using Auth
    email: "ss@gmail.com",
  });

  useEffect(() => {
    axios
      .get(`https://assignment12-server-mocha.vercel.app/donation-requests/${id}`)
      .then((res) => setRequest(res.data))
      .catch((err) => console.error("Error fetching details:", err));
  }, [id]);

  const handleConfirmDonation = () => {
    axios
      .patch(`https://assignment12-server-mocha.vercel.app/donation-requests/${id}/donate`, {
        donorName: user.name,
        donorEmail: user.email,
      })
      .then((res) => {
        console.log("Donation confirmed:", res.data);
        alert("Donation confirmed successfully!");
        setShowModal(false);
      })
      .catch((err) => {
        console.error("Error confirming donation:", err);
        alert("Failed to confirm donation.");
      });
  };

  if (!request) return <p className="p-4">Loading request details...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Donation Request Details</h1>
      <div className="border p-4 rounded shadow max-w-md">
        <p>
          <strong>Recipient Name:</strong> {request.recipientName}
        </p>
        <p>
          <strong>Location:</strong> {request.location}
        </p>
        <p>
          <strong>Blood Group:</strong> {request.bloodGroup}
        </p>
        <p>
          <strong>Date:</strong> {request.date}
        </p>
        <p>
          <strong>Time:</strong> {request.time}
        </p>
        <p>
          <strong>Status:</strong> {request.status}
        </p>

        {request.status === "pending" && (
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded"
          >
            Donate
          </button>
        )}
      </div>

      {/* Donation Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full">
            <h2 className="text-xl font-semibold mb-4">Confirm Donation</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleConfirmDonation();
              }}
            >
              <div className="mb-4">
                <label className="block font-semibold mb-1">Donor Name</label>
                <input
                  type="text"
                  value={user.name}
                  readOnly
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block font-semibold mb-1">Donor Email</label>
                <input
                  type="email"
                  value={user.email}
                  readOnly
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded"
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationRequestDetails;
