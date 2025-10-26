import React from "react";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
      <h1 className="text-4xl font-bold mb-8">University Landing Pages</h1>
      <div className="space-x-6">
        <Link
          to="/university-a"
          className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
        >
          Visit University A
        </Link>
        <Link
          to="/university-b"
          className="bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
        >
          Visit University B
        </Link>
      </div>
    </div>
  );
}
