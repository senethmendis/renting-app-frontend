import React from "react";

const CheckBox = ({ label, name, checked, id, onChange }) => {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4"
      />
      <label htmlFor={id} className="mx-2 text-wrap">
        {label}
      </label>
    </div>
  );
};

export default CheckBox;
