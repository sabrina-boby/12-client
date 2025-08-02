import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BloodDonationRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios
      .get("https://assignment12-server-mocha.vercel.app/donation-requests")
      .then((res) => {
        console.log("API response:", res.data);
        setRequests(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Pending Blood Donation Requests
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.isArray(requests) && requests.length > 0 ? (
          requests.map((req) => (
            <div key={req._id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{req.recipientName}</h2>
              <p>
                <b>Location:</b> {req.location}
              </p>
              <p>
                <b>Blood Group:</b> {req.bloodGroup}
              </p>
              <p>
                <b>Date:</b> {req.date}
              </p>
              <p>
                <b>Time:</b> {req.time}
              </p>
              <Link to={`/donation-request/${req._id}`}>
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">
                  View
                </button>
              </Link>
            </div>
          ))
        ) : (
          <p>No pending requests found.</p>
        )}
      </div>
    </div>
  );
};

export default BloodDonationRequests;
