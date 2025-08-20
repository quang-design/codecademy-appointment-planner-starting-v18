import React from "react";

/**
 * @typedef {Object} ContactFormProps
 * @property {{ name: string, phone: string, email: string }} values
 * @property {{ setName: React.Dispatch<React.SetStateAction<string>>, setPhone: React.Dispatch<React.SetStateAction<string>>, setEmail: React.Dispatch<React.SetStateAction<string>> }} setters
 * @property {() => void} handleSubmit
 */

/** @param {ContactFormProps} props */
export const ContactForm = ({
  values: { name, phone, email },
  setters: { setName, setPhone, setEmail },
  handleSubmit
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={name}
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="tel"
        name="phone"
        value={phone}
        placeholder="Phone"
        onChange={(e) => setPhone(e.target.value)}
        pattern="^\+?[1-9]\d{1,14}$"
        title="E.164: up to 15 digits, optional leading +"
        required
      />
      <input
        type="email"
        name="email"
        value={email}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
        title="Enter a valid email like name@example.com"
        required
      />
      <button type="submit">Add Contact</button>
    </form>
  );
};

