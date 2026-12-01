export default function ContactItem({ person }) {
  return (
    <li>
      {person.name} {person.phone}
    </li>
  );
}
