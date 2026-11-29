import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", phone: "040-123456", id: 1 },
    { name: "Ada Lovelace", phone: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", phone: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", phone: "39-23-6423122", id: 4 },
  ]);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handlePhoneChange = (event) => {
    setNewPhone(event.target.value);
  };

  const handleSearchFilter = (event) => {
    setSearchFilter(event.target.value);
  };

  const handleNameSubmit = (event) => {
    event.preventDefault();
    if (
      persons.some(
        (person) => person.name.toLowerCase() === newName.toLowerCase(),
      )
    ) {
      alert(`${newName} is already in the phonebook`);
    } else {
      const newPerson = {
        name: newName,
        phone: newPhone,
        id: persons.length + 1,
      };
      setPersons(persons.concat(newPerson));
      setNewName("");
      setNewPhone("");
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <label htmlFor="search">Search: </label>
      <input
        value={searchFilter}
        id="search"
        type="text"
        onChange={handleSearchFilter}
      />
      <h2>Add New</h2>
      <form onSubmit={handleNameSubmit}>
        <div>
          <label htmlFor="name">name: </label>
          <input
            value={newName}
            id="name"
            type="text"
            onChange={handleNameChange}
          />
          <br />
          <label htmlFor="phone">phone: </label>
          <input
            value={newPhone}
            id="phone"
            type="text"
            onChange={handlePhoneChange}
          />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>debug: {newName}</div>
      <ul>
        {persons
          .filter((person) =>
            person.name.toLowerCase().includes(searchFilter.toLowerCase()),
          )
          .map((person) => (
            <li key={person.id}>
              {person.name} {person.phone}
            </li>
          ))}
      </ul>
    </div>
  );
};

export default App;
