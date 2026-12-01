import ContactItem from "./ContactItem";

export default function ContactList({ persons, searchFilter }) {
  return (
    <ul>
      {persons
        .filter((person) =>
          person.name.toLowerCase().includes(searchFilter.toLowerCase()),
        )
        .map((person) => (
          <ContactItem key={person.id} person={person} />
        ))}
    </ul>
  );
}
