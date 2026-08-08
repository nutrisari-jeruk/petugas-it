import React from "react";

function FormFieldView({ label, value, placeholder }) {
  return (
    <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
      <div className="form-label xl:w-64">
        <div className="text-left">
          <div className="flex items-center">
            <div className="font-medium">{label}</div>
          </div>
        </div>
      </div>
      <div className="w-full flex-1">
        <input
          type="text"
          className="form-control"
          placeholder={placeholder}
          value={value || "-"}
          disabled
        />
      </div>
    </div>
  );
}

export default FormFieldView;
