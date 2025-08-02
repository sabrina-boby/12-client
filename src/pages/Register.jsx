import Lottie from "lottie-react";
import { useContext, useEffect, useState } from "react";
import {
  BiEnvelope,
  BiImageAdd,
  BiKey,
  BiUser,
  BiDroplet,
} from "react-icons/bi";
import { Link, useNavigate } from "react-router";
import happy from "../assets/happy.json";
import { AuthContext } from "../context/AuthContext/AuthContext";
import axios from "axios";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const Register = () => {
  const goTo = useNavigate();
  const { createUser, signIn, user, setUser, updateUser } =
    useContext(AuthContext);

  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");

  useEffect(() => {
    axios.get("https://assignment12-server-mocha.vercel.app/api/districts").then((res) => {
      setDistricts(res.data);
    });
  }, []);

  useEffect(() => {
    if (selectedDistrict) {
      axios
        .get(`https://assignment12-server-mocha.vercel.app/api/upazilas/${selectedDistrict}`)
        .then((res) => {
          setUpazilas(res.data);
        });
    }
    
  }, [selectedDistrict]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const districtId = form.district.value;
    const selectedDistrictObj = districts.find((d) => d.id === districtId);
    

    const name = form.name.value;
    const email = form.email.value;
    const photoURL = form.photoURL.value;
    const bloodGroup = form.blood.value;
    const district = selectedDistrictObj?.name || ""; // get name
    const upazila = form.upazila.value;
    const pass = form.pass.value;
    const confirm = form.confirm.value;

    if (pass !== confirm) {
      return alert("Passwords do not match");
    }

    createUser(email, pass)
      .then((res) => {
        updateUser({ displayName: name, photoURL }).then(() => {
          const newUser = {
            uid: res.user.uid,
            name,
            email,
            photoURL,
            bloodGroup,
            district, // this is now the NAME, not the ID
            upazila,
            role: "donor",
            status: "active",
          };

          axios.post("https://assignment12-server-mocha.vercel.app/api/users", newUser).then(() => {
            setUser(newUser);
            goTo(location.state || "/");
          });
        });
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="bg-[url(/bg.png)] bg-contain">
      <div className="bg-white bg-opacity-90 min-h-screen">
        <div className="w-11/12 mx-auto py-10 m-5 p-5">
          <div className="title mt-5">
            <h2 className="text-3xl font-bold text-center">Join with Us</h2>
          </div>

          <div className="flex justify-between items-center gap-5 pt-8">
            <div className="login-for flex-1">
              <form
                onSubmit={handleSubmit}
                className="bg-white p-5 flex flex-col gap-6 backdrop-blur-sm bg-opacity-10 shadow-lg rounded-lg"
              >
                <div className="flex gap-2 items-center">
                  <BiUser className="text-2xl text-slate-500" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="input"
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <BiImageAdd className="text-2xl text-slate-500" />
                  <input
                    type="url"
                    name="photoURL"
                    placeholder="Image URL"
                    required
                    className="input"
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <BiEnvelope className="text-2xl text-slate-500" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className="input"
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <BiKey className="text-2xl text-slate-500" />
                  <input
                    type="password"
                    name="pass"
                    placeholder="Password"
                    required
                    className="input"
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <BiKey className="text-2xl text-slate-500" />
                  <input
                    type="password"
                    name="confirm"
                    placeholder="Confirm Password"
                    required
                    className="input"
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <BiDroplet className="text-2xl text-slate-500" />
                  <select name="blood" required className="input">
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map((bg, idx) => (
                      <option key={idx} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2 items-center">
                  <span className="text-xl text-slate-500">🏙️</span>
                  <select
                    name="district"
                    required
                    className="input"
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                  >
                    <option value="">Select District</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2 items-center">
                  <span className="text-xl text-slate-500">📍</span>
                  <select name="upazila" required className="input">
                    <option value="">Select Upazila</option>
                    {upazilas.map((u) => (
                      <option key={u.id} value={u.name}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="submit"
                  value="Register Now"
                  className="btn cursor-pointer"
                />

                <p className="text-center text-sm text-slate-600 mt-2">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-orange-500 font-medium hover:underline"
                  >
                    SignIn
                  </Link>
                </p>
              </form>
            </div>

            <div className="lottie flex-1 flex mx-20">
              <Lottie animationData={happy}></Lottie>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;


