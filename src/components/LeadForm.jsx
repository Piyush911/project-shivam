import React, { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "",
    course: "",
    intake: "",
    consent: false,
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // const base = import.meta.env.VITE_API_URL ?? "";
      // const res = await fetch(`${base}/api/lead`, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(form),
      // });
      setMessage("Form submitted successfully!");
      // else setMessage("Something went wrong.");
    } catch {
      setMessage("Error submitting form.");
    }
  };

  return (
    <section id="contact" className="py-10 bg-gray-100">
      <h3 className="text-2xl font-semibold text-center mb-6">Apply Now</h3>
      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
      >
        <input name="fullName" onChange={handleChange} placeholder="Full Name" required className="w-full border p-2 rounded" />
        <input type="email" name="email" onChange={handleChange} placeholder="Email" required className="w-full border p-2 rounded" />
        <input type="tel" name="phone" pattern="[0-9]{10}" onChange={handleChange} placeholder="Phone Number" required className="w-full border p-2 rounded" />
        <input name="state" onChange={handleChange} placeholder="State" className="w-full border p-2 rounded" />
        <input name="course" onChange={handleChange} placeholder="Course Interested" className="w-full border p-2 rounded" />
        <input name="intake" onChange={handleChange} placeholder="Intake Year" className="w-full border p-2 rounded" />
        <label className="flex items-center space-x-2">
          <input type="checkbox" name="consent" onChange={handleChange} />
          <span>I agree to terms and conditions.</span>
        </label>
        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Submit</button>
        {message && <p className="text-center mt-3">{message}</p>}
      </form>
    </section>
  );
}
