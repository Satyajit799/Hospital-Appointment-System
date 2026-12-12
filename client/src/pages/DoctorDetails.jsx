import { useEffect, useState } from "react";
import { RiStarFill, RiAlarmLine } from "@remixicon/react";
import { useParams, useNavigate } from "react-router-dom";

import api from "../services/api";
import { toast } from "react-toastify";
import MainLayout from "./../layouts/MainLayout";

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";
  const isPatient = user?.role === "patient";

  // ---- state (all hooks stay ABOVE the early return) ----
  const [doctor, setDoctor] = useState(null);

  const [appointmentData, setAppointmentData] = useState({
    appointmentDate: "",
    appointmentTime: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);
  const [uploading, setUploading] = useState(false);

  // ---- load doctor ----
  useEffect(() => {
    fetchDoctor();
  }, [id]);

  const fetchDoctor = async () => {
    try {
      const res = await api.get(`/doctors/${id}`);
      setDoctor(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ---- booking (patients) ----
  const handleChange = (e) => {
    setAppointmentData({
      ...appointmentData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookAppointment = async () => {
    const today = new Date().toISOString().split("T")[0];

    if (appointmentData.appointmentDate < today) {
      toast.error("Past dates are not allowed");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/appointments",
        {
          doctorId: doctor._id,
          appointmentDate: appointmentData.appointmentDate,
          appointmentTime: appointmentData.appointmentTime,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      toast.success("Appointment Booked Successfully");
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  // ---- update / delete (admin) ----
  const startEdit = () => {
    setEditData({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      fees: doctor.fees,
      image: doctor.image,
      availableDays: doctor.availableDays,
      availableTime: { ...doctor.availableTime },
    });
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const toggleDay = (day) => {
    setEditData((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day],
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("image", file);

    try {
      setUploading(true);
      const token = localStorage.getItem("token");

      const res = await api.post("/doctors/upload-image", data, {
        headers: { Authorization: `Bearer ${token}` },
        // don't set Content-Type; axios adds the multipart boundary itself
      });

      setEditData((prev) => ({ ...prev, image: res.data.url }));
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(error.response?.data?.message || "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.put(`/doctors/${id}`, editData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctor(res.data);
      setIsEditing(false);
      toast.success("Doctor updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${doctor.name}? This cannot be undone.`))
      return;
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Doctor deleted");
      navigate("/doctors");
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  // ---- early return comes AFTER all hooks ----
  if (!doctor) {
    return <h1>Loading...</h1>;
  }

  return (
    <MainLayout>
      <div className=" max-w-3xl mx-auto p-6 text-black dark:bg-gray-800">
        <div
          className="
bg-white/80 
backdrop-blur-lg
rounded-3xl
shadow-xl
p-8
border
border-gray-100
"
        >
          <div className="flex justify-center">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="
  w-36
  h-36
  rounded-full
  object-cover
  border-4
  border-blue-100
  shadow-lg
  "
            />
          </div>

          <div className="flex justify-center mt-4">
            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium">
              {doctor.specialization}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-yellow-50 rounded-2xl p-5 text-center">
              <p className="text-3xl">
                <RiStarFill
                  className="inline-block"
                  color="rgba(240,187,64,1)"
                />
              </p>
              <p className="font-semibold mt-2">{doctor.experience} Years</p>
            </div>

            <div className="bg-green-50 rounded-2xl p-5 text-center">
              <p className="text-3xl">💰</p>
              <p className="font-semibold mt-2">₹{doctor.fees}</p>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold">Available Days</h2>

            <div className="flex flex-wrap gap-3 mt-4 justify-center">
              {doctor.availableDays.map((day) => (
                <span
                  key={day}
                  className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="font-semibold text-gray-700">
              <RiAlarmLine className="inline-block" /> Available Time
            </p>

            <p className="text-lg mt-2">
              {doctor.availableTime.start}-{doctor.availableTime.end}
            </p>
          </div>

          {/* ---------------- ADMIN: update / delete ---------------- */}
          {isAdmin && (
            <div className="mt-8">
              {!isEditing ? (
                <div className="flex gap-4">
                  <button
                    onClick={startEdit}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-semibold"
                  >
                    Update Doctor
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl font-semibold"
                  >
                    Delete Doctor
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <input
                    name="name"
                    value={editData.name}
                    onChange={handleEditChange}
                    placeholder="Name"
                    className="w-full border rounded-lg p-3"
                  />
                  <input
                    name="specialization"
                    value={editData.specialization}
                    onChange={handleEditChange}
                    placeholder="Specialization"
                    className="w-full border rounded-lg p-3"
                  />
                  <input
                    type="number"
                    name="experience"
                    value={editData.experience}
                    onChange={handleEditChange}
                    placeholder="Experience (years)"
                    className="w-full border rounded-lg p-3"
                  />
                  <input
                    type="number"
                    name="fees"
                    value={editData.fees}
                    onChange={handleEditChange}
                    placeholder="Fees"
                    className="w-full border rounded-lg p-3"
                  />
                  <div>
                    <label className="block font-medium mb-2">
                      Doctor Photo
                    </label>

                    {editData.image && (
                      <img
                        src={editData.image}
                        alt="Preview"
                        className="w-24 h-24 rounded-full object-cover mb-3"
                      />
                    )}

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageUpload}
                      className="w-full border rounded-lg p-3"
                    />

                    {uploading && (
                      <p className="text-sm mt-2">Uploading...</p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {ALL_DAYS.map((day) => (
                      <label key={day} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editData.availableDays.includes(day)}
                          onChange={() => toggleDay(day)}
                        />
                        {day}
                      </label>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <input
                      type="time"
                      value={editData.availableTime.start}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          availableTime: {
                            ...editData.availableTime,
                            start: e.target.value,
                          },
                        })
                      }
                      className="w-full border rounded-lg p-3"
                    />
                    <input
                      type="time"
                      value={editData.availableTime.end}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          availableTime: {
                            ...editData.availableTime,
                            end: e.target.value,
                          },
                        })
                      }
                      className="w-full border rounded-lg p-3"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleUpdate}
                      disabled={uploading}
                      className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-3 rounded-2xl font-semibold"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-3 rounded-2xl font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ---------------- PATIENT: booking ---------------- */}
          {isPatient && (
            <div className="mt-8">
              <input
                type="date"
                name="appointmentDate"
                value={appointmentData.appointmentDate}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mb-4"
              />

              <input
                type="time"
                name="appointmentTime"
                value={appointmentData.appointmentTime}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mb-4"
              />

              <button
                onClick={handleBookAppointment}
                className="
w-full
mt-6
bg-linear-to-r
from-blue-500
to-blue-700
hover:scale-105
transition-all
duration-300
text-white
py-4
rounded-2xl
font-semibold
shadow-lg
"
              >
                Book Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default DoctorDetails;
