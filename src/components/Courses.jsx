import React from "react";

export default function Courses() {
  const data = ["B.Tech", "MBA", "BCA", "M.Tech"];
  return (
    <section id="courses" className="py-10 bg-gray-100 text-center">
      <h3 className="text-2xl font-semibold mb-4">Courses Offered</h3>
      <div className="flex flex-wrap justify-center gap-4">
        {data.map((course) => (
          <div key={course} className="bg-white shadow-md rounded-lg px-6 py-4">
            {course}
          </div>
        ))}
      </div>
    </section>
  );
}
