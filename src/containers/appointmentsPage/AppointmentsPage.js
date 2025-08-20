import React, { useState } from "react";

import { AppointmentForm } from "../../components/appointmentForm/AppointmentForm";
import { TileList } from "../../components/tileList/TileList";

/**
 * @typedef {Object} AppointmentsPageProps
 * @property {Appointment[]} appointments
 * @property {Contact[]} contacts
 * @property {(title: Appointment["title"], contact: Appointment["contact"], datetime: Appointment["datetime"]) => void} addAppointment
 */

/** @param {AppointmentsPageProps} props */
export const AppointmentsPage = ({ appointments, contacts, addAppointment }) => {
  /*
  Define state variables for 
  appointment info
  */

  const [title, setTitle] = useState("");
  const [contact, setContact] = useState("");
  const [datetime, setDatetime] = useState(new Date());

  const handleSubmit = (e) => {
    e.preventDefault();

    addAppointment(title, contact, datetime);

    setTitle(""); setContact(""); setDatetime(new Date());
  };

  return (
    <div>
      <section>
        <h2>Add Appointment</h2>
        <AppointmentForm
          contacts={contacts}
          values={{ title, contact, datetime }}
          setters={{ setTitle, setContact, setDatetime }}
          handleSubmit={handleSubmit}
        />
      </section>
      <hr />
      <section>
        <h2>Appointments</h2>
        <TileList tiles={appointments} />
      </section>
    </div>
  );
};