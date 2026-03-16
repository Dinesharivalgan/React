import React from "react";
import StudentCard from "./StudentCard";

function StudentCardParent() {
  const students = [
    { id: 1, name: "Arun", mark: 85 },
    { id: 2, name: "Divya", mark: 45 },
    { id: 3, name: "Kumar", mark: 72 }
  ];

  return (
    <div>
      <h2>Students Name & marks:</h2>

      {students.map((childrens) => (
        <StudentCard obj={childrens.id} student={childrens} />
      ))}
    </div>
  );
}

export default StudentCardParent;