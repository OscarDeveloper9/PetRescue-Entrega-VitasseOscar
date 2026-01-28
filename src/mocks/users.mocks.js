import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

export const generateUser = () => {
  return {
    _id: faker.database.mongodbObjectId(),
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email(),
    password: bcrypt.hashSync("coder123", 10),
    role: faker.helpers.arrayElement(["user", "admin"]),
    pets: [],
  };
};

export const generateUsers = (qty = 50) => {
  const users = [];
  for (let i = 0; i < qty; i++) {
    users.push(generateUser());
  }
  return users;
};
