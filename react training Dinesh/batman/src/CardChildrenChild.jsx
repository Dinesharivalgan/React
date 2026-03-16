import React from "react";

const CardChildrenChild = ({ children }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "10px",
        width: "250px",
        textAlign: "center",
        
      }}
    >
      {children}
    </div>
  );
};

export default CardChildrenChild;
