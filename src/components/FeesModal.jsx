import React from "react";

export default function FeesModal({ show, close }) {
  if (!show) return null;

  const fees = [
    { course: "B.Tech", range: "₹80,000 - ₹1,20,000/year" },
    { course: "MBA", range: "₹1,00,000 - ₹1,50,000/year" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-80 text-center">
        <h3 className="text-lg font-semibold mb-4">Course-wise Fees</h3>
        {fees.map((f) => (
          <p key={f.course}>
            <strong>{f.course}:</strong> {f.range}
          </p>
        ))}
        <button
          onClick={close}
          className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}
