
import React, { useEffect, useState } from "react";
import axios from "axios";

const SearchPage = () => {
  const [bloodGroup, setBloodGroup] = useState("");
  const [districts, setDistricts] = useState([]);
  const [selectedDistrictId, setSelectedDistrictId] = useState("");
  const [upazilas, setUpazilas] = useState([]);
  const [selectedDistrictName, setSelectedDistrictName] = useState("");
  const [selectedUpazilaName, setSelectedUpazilaName] = useState("");
  const [donors, setDonors] = useState([]);

  // Load districts on page load
  useEffect(() => {
    axios.get("https://assignment12-server-mocha.vercel.app/api/districts").then((res) => {
      setDistricts(res.data);
    });
  }, []);

  // Load upazilas when district is selected
  useEffect(() => {
    if (selectedDistrictId) {
      axios
        .get(`https://assignment12-server-mocha.vercel.app/api/upazilas/${selectedDistrictId}`)
        .then((res) => {
          setUpazilas(res.data);
        });
    }
  }, [selectedDistrictId]);

  const handleSearch = async () => {
    if (!bloodGroup || !selectedDistrictName || !selectedUpazilaName) {
      alert("Please select all fields");
      return;
    }

    const trimmedDistrict = selectedDistrictName.trim();
    const trimmedUpazila = selectedUpazilaName.trim();

    try {
      const res = await axios.get("https://assignment12-server-mocha.vercel.app/api/donors/search", {
        params: {
          bloodGroup,
          district: trimmedDistrict,
          upazila: trimmedUpazila,
        },
      });
      setDonors(res.data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Search Donors</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Blood Group Dropdown */}
        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Select Blood Group</option>
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>

        {/* District Dropdown */}
        <select
          value={selectedDistrictId}
          onChange={(e) => {
            const selectedId = e.target.value;
            setSelectedDistrictId(selectedId);
            const district = districts.find((d) => String(d.id) === selectedId);
            setSelectedDistrictName(district?.name || "");
            setSelectedUpazilaName(""); // reset upazila
            setUpazilas([]);
            setDonors([]); // clear results
          }}
          className="p-2 border rounded"
        >
          <option value="">Select District</option>
          {districts.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        {/* Upazila Dropdown */}
        <select
          value={selectedUpazilaName}
          onChange={(e) => {
            setSelectedUpazilaName(e.target.value);
            setDonors([]); // clear results
          }}
          className="p-2 border rounded"
          disabled={!upazilas.length}
        >
          <option value="">Select Upazila</option>
          {upazilas.map((u) => (
            <option key={u.id} value={u.name}>
              {u.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {donors.length > 0 ? (
          donors.map((donor) => (
            <div key={donor._id} className="p-4 border rounded shadow flex flex-col items-center">
              <img className="h-40 w-40 rounded-full " src={donor.photoURL} alt="" />
              <h2 className="text-lg font-bold">Name: {donor.name}</h2>
              <p>Email: {donor.email}</p>
              <p>Blood Group: {donor.bloodGroup}</p>
              <p>District: {donor.district}</p>
              <p>Upazila: {donor.upazila}</p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-gray-600">No donors found</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
