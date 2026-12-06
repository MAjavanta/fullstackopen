import { useEffect, useState } from "react";
import personService from "./services/persons";
import ContactList from "./components/ContactList";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await personService.getAll();
        setPersons(data);
      } catch (error) {
        console.log(error);
      }
    };
    load();
  }, []);

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handlePhoneChange = (event) => {
    setNewPhone(event.target.value);
  };

  const handleSearchFilter = (event) => {
    setSearchFilter(event.target.value);
  };

  const handleFormSubmit = async (event) => {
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
      };
      const data = await personService.create(newPerson);
      setPersons(persons.concat(data));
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
      <form onSubmit={handleFormSubmit}>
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
      <ContactList persons={persons} searchFilter={searchFilter} />
    </div>
  );
};

export default App;
