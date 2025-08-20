# Appointment Planner (React)

A front-end challenge project to practice functional React components and hooks by building a simple contacts and appointments manager. The app has two pages:

- Contacts: View and add contacts
- Appointments: View and add appointments associated with a contact

Routing between pages is implemented with React Router.

## Features

- Add and list contacts (name, phone, email)
- Add and list appointments (title/name, contact, date, time)
- Duplicate-name prevention for contacts
- Reusable list rendering via Tile/TileList components
- Contact selection via a ContactPicker component

## Tech Stack

- React (functional components + hooks)
- React Router
- Create React App tooling

## Getting Started

Prerequisites:
- Node.js and npm installed

Setup:
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm start
   ```
3. Open http://localhost:3000 if a tab doesn’t open automatically.

Build for production:
```bash
npm run build
```

## Project Structure

```
public/
  index.html
  index.css
src/
  App.js
  index.js
  containers/
    contactsPage/
      ContactsPage.js
    appointmentsPage/
      AppointmentsPage.js
  components/
    contactForm/
      ContactForm.js
    appointmentForm/
      AppointmentForm.js
    contactPicker/
      ContactPicker.js
    tile/
      Tile.js
    tileList/
      TileList.js
```

Key files:
- `src/App.js`: Top-level stateful component; holds contacts and appointments, passes props to pages, and handles routing.
- `src/containers/contactsPage/ContactsPage.js`: Manages adding/listing contacts.
- `src/containers/appointmentsPage/AppointmentsPage.js`: Manages adding/listing appointments.
- `src/components/*`: Stateless, reusable form and display components.

## Implementation Requirements (Summary)

1. App (`src/App.js`)
   - Keep state: `contacts: Array<Contact>`, `appointments: Array<Appointment>`
   - Provide callbacks:
     - `addContact(name, phone, email)` → push new contact
     - `addAppointment(title, contact, datetime)` → push new appointment
   - Pass props to pages:
     - To `ContactsPage`: contacts, `addContact`
     - To `AppointmentsPage`: appointments, contacts, `addAppointment`

2. ContactsPage (`src/containers/contactsPage/ContactsPage.js`)
   - Local state: name, phone, email
   - Detect duplicate names when name changes and indicate duplicates
   - On submit: add contact only if not duplicate; then clear form
   - Render:
     - Add Contact: `ContactForm` (controlled inputs, submit handler)
     - Contacts: `TileList` with contacts

3. ContactForm (`src/components/contactForm/ContactForm.js`)
   - Stateless; render a form with 3 controlled inputs (name, phone, email) and submit button
   - Phone input should include a `pattern` regex for your locale (e.g., `^\\+?[0-9\-() ]{7,}$`)

4. TileList (`src/components/tileList/TileList.js`)
   - Stateless; receive an array of objects
   - Map objects to `Tile` components, passing `name` and `description` props

5. Tile (`src/components/tile/Tile.js`)
   - Stateless; receive `name` and `description`
   - Render `<p class="tile-title">` for name
   - Render each value in `description` as `<p class="tile">`
   - Tips: `Object.values(description).map((v, i) => ...)`

6. AppointmentsPage (`src/containers/appointmentsPage/AppointmentsPage.js`)
   - Local state: title, contact, datetime
   - On submit: add appointment and clear form
   - Render:
     - Add Appointment: `AppointmentForm`
     - Appointments: `TileList` with appointments

7. AppointmentForm (`src/components/appointmentForm/AppointmentForm.js`)
   - Stateless; render a form with controlled inputs for title, contact, datetime
   - Include `ContactPicker` for selecting a contact
   - Use `getTodayString()` to set `min` on date input

8. ContactPicker (`src/components/contactPicker/ContactPicker.js`)
   - Stateless; props: `contacts`, `onChange`, `value`, `name`
   - Render a `<select>`:
     - Default option: "No Contact Selected" with value ""
     - Options from contact names

## Usage Notes

- Phone pattern: Adjust the regex to match the phone-number format you prefer.
- Date picker: Ensure `min` uses today’s date via `getTodayString()` so past dates are disabled.
- Routing: You don’t need prior React Router knowledge—the starter already wires routes for you.

## Scripts

- `npm start` — Run dev server with hot reload
- `npm test` — Run tests (if/when added)
- `npm run build` — Production build

## Learning Objectives

- Practice functional components and hooks
- Manage lifted state across routes
- Build reusable presentational components
- Work with controlled forms and validation
