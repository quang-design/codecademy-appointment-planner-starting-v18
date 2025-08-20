import React from "react";
import { ContactPicker } from "../contactPicker/ContactPicker";

const getTodayString = () => {
  const [month, day, year] = new Date()
    .toLocaleDateString("en-US")
    .split("/");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

export const AppointmentForm = ({
  contacts,
  values: { title, contact, datetime },
  setters: { setTitle, setContact, setDatetime },
  handleSubmit
}) => {

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">Title:</label>
      <input type="text" id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <label htmlFor="contact">Contact:</label>
      <ContactPicker contacts={contacts} value={contact} onChange={(e) => setContact(e.target.value)} />
      <label htmlFor="datetime">Date:</label>
      <input type="datetime-local" id="datetime" name="datetime" value={datetime} onChange={(e) => setDatetime(e.target.value)} min={`${getTodayString()}T00:00`} required />
      <button type="submit">Add Appointment</button>
    </form>
  );
};
