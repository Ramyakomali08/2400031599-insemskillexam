import React from "react";
import "./App.css";

function App() {
  const students = ["Deepak", "Ramya", "Keerthi", "Reshma"];

  return (
    <div className="container">
      <h1>Student Dashboard</h1>
      <div className="cards">
        {students.map((student, index) => (
          <div key={index} className="card">
            Welcome, {student}!
          </div> ))}
      </div>
    </div>
  );
}

export default App;