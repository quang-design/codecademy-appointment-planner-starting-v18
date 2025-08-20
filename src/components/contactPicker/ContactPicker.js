import React from "react";

export const ContactPicker = ({ contacts = [], value, onChange, name = "contact", id = "contact" }) => {
  return (
    <select name={name} id={id} value={value} onChange={onChange} required>
      <option value="" disabled>
        Select a contact
      </option>
      {contacts.map((c) => (
        <option key={c.name} value={c.name}>
          {c.name}
        </option>
      ))}
    </select>
  );
};
