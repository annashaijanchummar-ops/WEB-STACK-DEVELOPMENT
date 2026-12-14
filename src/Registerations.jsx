import React, { useState } from "react";

export default function Registration() {
  const [form, setForm] = useState({ name: "", email: "", roomType: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("hotelRegistration", JSON.stringify(form));
    alert("Registration submitted!");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Hotel Registration</h2>
      <form onSubmit={handleSubmit} className="grid gap-3">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        />
        <select
          name="roomType"
          value={form.roomType}
          onChange={handleChange}
          className="p-2 border rounded"
          required
        >
          <option value="">Select Room Type</option>
          <option value="Single">Single</option>
          <option value="Double">Double</option>
          <option value="Suite">Suite</option>
        </select>
        <button type="submit" className="p-2 border rounded">Submit</button>
      </form>
    </div>
  );
}
