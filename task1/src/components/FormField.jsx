import React from 'react';
import { useField, useFormikContext } from 'formik';

// The FormField is built to be reusable. It hooks into Formik to manage state and validation.
const FormField = ({ text, name, value, placeholder, validator, errorMessage }) => {
  const { submitCount, setFieldValue, setFieldTouched } = useFormikContext();
  const [field, meta] = useField(name);

  // Requirement: Errors only show up AFTER a submit attempt is made.
  // We check if the field has been "touched" which we trigger on submit.
  const showError = meta.error && meta.touched;

  const handleChange = (e) => {
    const newValue = e.target.value;
    setFieldValue(name, newValue);
    
    // Once they've hit submit once, we start giving them live feedback as they fix errors.
    if (submitCount > 0) {
      setFieldTouched(name, true, true);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label for the input */}
      {text && (
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider" htmlFor={name}>
          {text}
        </label>
      )}
      
      <input
        name={field.name}
        onBlur={field.onBlur}
        onChange={handleChange}
        id={name}
        placeholder={placeholder}
        // Using the passed value or the Formik internal state
        value={value !== undefined ? value : field.value}
        className={`bg-white border-2 rounded-xl px-4 py-3 text-slate-900 transition-all outline-none 
          ${showError ? 'border-red-500 bg-red-50/10' : 'border-slate-100 focus:border-violet-600 focus:bg-white'}`}
      />

      {/* 
        Requirement: If no validator/errorMessage is passed, default to 'This field is required'.
        We handle this by checking the errorMessage prop or the validation meta.
      */}
      {showError && (
        <span className="text-xs font-bold text-red-500 mt-1">
          {errorMessage || meta.error || (validator ? `Invalid ${validator}` : 'This field is required')}
        </span>
      )}
    </div>
  );
};

export default FormField;
