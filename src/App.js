import React, { useState } from "react";
import { RouterProvider, createBrowserRouter, createRoutesFromElements, Route, Navigate } from "react-router-dom"
import Root, { ROUTES } from "./components/root/Root";
import { AppointmentsPage } from "./containers/appointmentsPage/AppointmentsPage";
import { ContactsPage } from "./containers/contactsPage/ContactsPage";

/**
 * @typedef {Object} Contact
 * @property {string} name
 * @property {string} phone
 * @property {string} email
 */

/**
 * @typedef {Object} Appointment
 * @property {string} name
 * @property {string} contact
 * @property {Date} datetime
 */

function App() {
  /** @type {[Contact[], React.Dispatch<React.SetStateAction<Contact[]>>]} */
  const [contacts, setContacts] = useState([
    {
      name: "John Doe",
      phone: "1234567890",
      email: "john.doe@example.com"
    }
  ]);

  /** @type {[Appointment[], React.Dispatch<React.SetStateAction<Appointment[]>>]} */
  const [appointments, setAppointments] = useState([
    {
      name: "John Doe",
      contact: "1234567890",
      datetime: "2025-08-20T09:12:34.567Z"
    }
  ]);

  /**
   * Add a new contact
   * @param {Contact["name"]} name
   * @param {Contact["phone"]} phone
   * @param {Contact["email"]} email
   * @returns {void}
   */
  const addContact = (name, phone, email) => {
    setContacts([...contacts, { name, phone, email }])
  }

  /**
   * Add a new appointment
   * @param {Appointment["name"]} name
   * @param {Appointment["contact"]} contact
   * @param {Appointment["datetime"]} datetime
   * @returns {void}
   */
  const addAppointment = (name, contact, datetime) => {
    setAppointments([...appointments, { name, contact, datetime }])
  }

  const router = createBrowserRouter(createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Navigate to={ROUTES.CONTACTS} replace />} />
      <Route path={ROUTES.CONTACTS} element={<ContactsPage contacts={contacts} addContact={addContact} />} />
      <Route path={ROUTES.APPOINTMENTS} element={<AppointmentsPage contacts={contacts} appointments={appointments} addAppointment={addAppointment} />} />
    </Route>
  ));

  return (
    <RouterProvider router={router} />
  );
}

export default App;
