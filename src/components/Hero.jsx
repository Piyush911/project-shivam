import React from "react";

export default function Hero({ university, cta }) {
  return (
    <section className="bg-indigo-600 text-white py-20 text-center">
      <h2 className="text-4xl font-bold mb-4">{university}</h2>
      <p className="mb-6 text-lg">Empowering the next generation of innovators and leaders.</p>
      <button
        onClick={cta}
        className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
      >
        Check Course-wise Fees
      </button>
    </section>
  );
}
