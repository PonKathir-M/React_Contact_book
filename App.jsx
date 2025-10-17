import React, { useState } from 'react';

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [search, setSearch] = useState('');

  const addContact = () => {
    if (name && phone) {
      setContacts([...contacts, { name, phone }]);
      setName('');
      setPhone('');
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>React Contact Book</h2>

      <input
        placeholder="Enter Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Enter Phone"
        value={phone}
        onChange={e => setPhone(e.target.value)}
      />
      <button onClick={addContact}>Add Contact</button>
      <br /><br />

      <input
        placeholder="Search Contact"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <ul>
        {filteredContacts.map((c, i) => (
          <li key={i}>
            {c.name} - {c.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
