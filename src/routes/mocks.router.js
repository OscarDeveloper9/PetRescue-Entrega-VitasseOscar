import { Router } from "express";
import { generateUsers } from "../mocks/users.mocks.js";
import { generatePet } from "../mocks/pets.mocks.js";
import { usersService, petsService } from "../services/index.js";

const router = Router();

// GET /api/mocks/mockingpets
router.get("/mockingpets", (req, res) => {
  const pets = [];

  for (let i = 0; i < 10; i++) {
    pets.push(generatePet());
  }

  res.json({
    status: "success",
    payload: pets,
  });
});

// GET /api/mocks/mockingusers
router.get("/mockingusers", (req, res) => {
  const users = generateUsers(50);

  res.json({
    status: "success",
    payload: users,
  });
});

// POST /api/mocks/generateData
router.post("/generateData", async (req, res) => {
  try {
    const { users, pets } = req.body;

    const usersToInsert = generateUsers(users);
    const petsToInsert = [];

    for (let i = 0; i < pets; i++) {
      petsToInsert.push(generatePet());
    }

    await usersService.createMany(usersToInsert);
    await petsService.createMany(petsToInsert);

    res.status(201).json({
      status: "success",
      users: usersToInsert.length,
      pets: petsToInsert.length,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

export default router;
