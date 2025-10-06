import React from "react";

const TextArea = ({ label, value, name, id, onChange, rows }) => {
  return (
    <>
      <label className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <textarea
        name={name}
        className="border border-gray-300 rounded-md p-2 w-full"
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
      ></textarea>
    </>
  );
};

export default TextArea;
