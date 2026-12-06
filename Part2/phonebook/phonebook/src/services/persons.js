import axios from "axios";

const baseAddress = "http://localhost:3001/persons";

const getAll = async () => {
  const response = await axios.get(baseAddress);
  return response.data;
};

const create = async (person) => {
  const response = await axios.post(baseAddress, person);
  return response.data;
};

const personService = { getAll, create };

export default personService;
