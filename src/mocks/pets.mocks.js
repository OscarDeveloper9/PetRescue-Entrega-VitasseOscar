import { faker } from "@faker-js/faker";

export const generatePet = () => ({
  _id: faker.database.mongodbObjectId(),
  name: faker.animal.petName(),
  specie: faker.helpers.arrayElement(["dog", "cat", "bird"]),
  age: faker.number.int({ min: 1, max: 15 }),
  adopted: faker.datatype.boolean(),
  owner: null,
});

export const generatePets = (qty = 1) => {
  const pets = [];
  for (let i = 0; i < qty; i++) {
    pets.push(generatePet());
  }
  return pets;
};
