// CourseCard.jsx
import React from "react";
import "./CourseCard.css";

function CourseCard() {
  return (
    <div className="container">

      {/* Card 1 */}
      <div className="card">
        <img
          src="https://img.freepik.com/free-vector/web-development-concept-illustration_114360-1685.jpg"
          alt="Full Stack"
        />

        <h2>Full Stack Development</h2>

        <p>
          <strong>Mentor:</strong> Janani
        </p>

        <p>
          <strong>Duration:</strong> 6 Months
        </p>

        <p>
          <strong>Rating:</strong> 4.8 ⭐
        </p>

        <p>
          <strong>Fee:</strong> ₹8000
        </p>
      </div>

      {/* Card 2 */}
      <div className="card">
        <img
          src="https://img.freepik.com/free-vector/data-extraction-concept-illustration_114360-4876.jpg"
          alt="Data Science"
        />

        <h2>Data Science</h2>

        <p>
          <strong>Mentor:</strong> Priya 
        </p>

        <p>
          <strong>Duration:</strong> 5 Months
        </p>

        <p>
          <strong>Rating:</strong> 4.7 ⭐
        </p>

        <p>
          <strong>Fee:</strong> ₹9500
        </p>
      </div>

      {/* Card 3 */}
      <div className="card">
        <img
          src="https://img.freepik.com/free-vector/app-development-concept-illustration_114360-5164.jpg"
          alt="Mobile App"
        />

        <h2>Mobile App Development</h2>

        <p>
          <strong>Mentor:</strong> John
        </p>

        <p>
          <strong>Duration:</strong> 4 Months
        </p>

        <p>
          <strong>Rating:</strong> 4.9 ⭐
        </p>

        <p>
          <strong>Fee:</strong> ₹7500
        </p>
      </div>

    </div>
  );
}

export default CourseCard;