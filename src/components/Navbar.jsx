import React from "react";

export default function Navbar({ title }) {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold text-indigo-700">{title}</h1>
      <div className="space-x-4">
        <a href="#courses" className="hover:text-indigo-600">Courses</a>
        <a href="#fees" className="hover:text-indigo-600">Fees</a>
        <a href="#contact" className="hover:text-indigo-600">Contact</a>
      </div>
    </nav>
  );
}
