import React, { useState } from "react";

const StudentCard = ({ student }) => {
  const [showResult, setShowResult] = useState();

  const getStatus = () => {
    return student.mark >= 50 ? "All Pass" : "Fail";
  };

  return (
    <div>
      <h3>Name: {student.name}</h3>
      <p>Mark: {student.mark}</p>

      <button onClick={() => setShowResult(!showResult)}>Click</button>

      {showResult && (
        <h4>Status: {getStatus()}</h4>
      )}
    </div>
  );
};

export default StudentCard;