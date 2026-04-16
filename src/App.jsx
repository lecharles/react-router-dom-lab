// src/App.jsx
import NavBar from './components/NavBar/NavBar';
import MailboxForm from './components/MailboxForm/MailboxForm';
import MailboxList from './components/MailboxList/MailboxList';
import MailboxDetails from './components/MailboxDetails/MailboxDetails';
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';

const App = () => {
  // App owns state and handlers. Child components receive them as props
  // addMailbox will be passed down to MailboxForm. mailboxes passed down to MailboxList and MailboxDetails
  const [mailboxes, setMailboxes] = useState([]);
  const addMailbox = (formData) => {
    const newMailbox = { ...formData, _id: Date.now() };
    setMailboxes([...mailboxes, newMailbox]);
  };
  return (
    <>
      <NavBar />
      <Routes>
        {/* Route expects two props: path (the URL) and element (the JSX to render) */}
        {/* https://reactrouter.com/api/components/Route */}
        <Route path="/" element={<main><h1>Post Office</h1></main>} />
        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />
        <Route path="/new-mailbox" element={<MailboxForm addMailbox={addMailbox} />} />
        <Route path="/mailboxes/:mailboxId" element={<MailboxDetails mailboxes={mailboxes} />} />
      </Routes>
    </>
  );
};

export default App;