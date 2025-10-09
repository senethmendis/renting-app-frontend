import React from "react";

const InputField = ({
  label,
  type,
  name,
  placeholder,
  onChange,
  value,
  required = false,
  readOnly,
  props,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2 ">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        {...props}
        type={type}
        name={name}
        onChange={onChange}
        className="border border-gray-300 rounded-md p-2 w-full"
        placeholder={placeholder}
        value={value}
        required={required}
        readOnly={readOnly}
      />
    </div>
  );
};

export default InputField;
