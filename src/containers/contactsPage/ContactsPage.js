import React, { useState, useMemo } from "react";

import { ContactForm } from "../../components/contactForm/ContactForm";
import { TileList } from "../../components/tileList/TileList";

/**
 * @typedef {Object} ContactsPageProps
 * @property {Contact[]} contacts
 * @property {(name: Contact["name"], phone: Contact["phone"], email: Contact["email"]) => void} addContact
 */

/** @param {ContactsPageProps} props */
export const ContactsPage = ({ contacts, addContact }) => {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const norm = s => s.trim().toLowerCase();
  const isDuplicated = useMemo(
    () => !!name && contacts.some(c => norm(c.name) === norm(name)),
    [name, contacts]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isDuplicated) return;

    addContact(name, phone, email);

    setName(""); setPhone(""); setEmail("");
  };

  return (
    <div>
      <section>
        <h2>Add Contact</h2>
        <ContactForm
          values={{ name, phone, email }}
          setters={{ setName, setPhone, setEmail }}
          handleSubmit={handleSubmit}
          isDuplicated={isDuplicated}
        />
        {isDuplicated &&
          <p role="alert" style={{ fontSize: "small", color: "red", marginTop: "5px" }}>Contact already exists</p>
        }
      </section>
      <hr />
      <section>
        <h2>Contacts</h2>
        <TileList tiles={contacts} />
      </section>
    </div>
  );
};
