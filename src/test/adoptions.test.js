import request from "supertest";
import { expect } from "chai";

// Base URL del servidor (puede sobreescribirse con variable de entorno)
const BASE_URL = process.env.BASE_URL || "http://localhost:8080";

describe("🐾 Adoption Router - Tests Funcionales", () => {
  const nonExistentId = "000000000000000000000001";
  const invalidId = "id-invalido-xyz";

  // ─────────────────────────────────────────────
  // GET /api/adoptions
  // ─────────────────────────────────────────────
  describe("GET /api/adoptions - Obtener todas las adopciones", () => {
    it("✅ Debe devolver status 200 y payload con array", async () => {
      const response = await request(BASE_URL).get("/api/adoptions");

      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("payload");
      expect(response.body.payload).to.be.an("array");
    });

    it("✅ Cada elemento del array debe tener la propiedad _id", async () => {
      const response = await request(BASE_URL).get("/api/adoptions");
      expect(response.status).to.equal(200);
      if (response.body.payload.length > 0) {
        expect(response.body.payload[0]).to.have.property("_id");
      }
    });
  });

  // ─────────────────────────────────────────────
  // GET /api/adoptions/:aid
  // ─────────────────────────────────────────────
  describe("GET /api/adoptions/:aid - Obtener adopción por ID", () => {
    it("❌ Debe devolver 404 si el ID (válido) no existe en BD", async () => {
      const response = await request(BASE_URL).get(
        `/api/adoptions/${nonExistentId}`,
      );
      expect(response.status).to.equal(404);
      expect(response.body).to.have.property("status", "error");
      expect(response.body).to.have.property("error", "Adoption not found");
    });

    it("❌ Debe devolver error si el ID tiene formato inválido", async () => {
      const response = await request(BASE_URL).get(
        `/api/adoptions/${invalidId}`,
      );
      expect(response.status).to.be.oneOf([400, 404, 500]);
    });

    it("✅ Debe devolver la adopción correcta si el ID existe", async () => {
      const allRes = await request(BASE_URL).get("/api/adoptions");
      const adoptions = allRes.body.payload;

      if (!adoptions || adoptions.length === 0) {
        console.log("    ⚠️  Sin adopciones en BD — test condicional omitido.");
        return;
      }

      const existingId = adoptions[0]._id;
      const response = await request(BASE_URL).get(
        `/api/adoptions/${existingId}`,
      );

      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("status", "success");
      expect(response.body.payload).to.have.property("_id", existingId);
    });
  });

  // ─────────────────────────────────────────────
  // POST /api/adoptions/:uid/:pid
  // ─────────────────────────────────────────────
  describe("POST /api/adoptions/:uid/:pid - Crear una adopción", () => {
    it("❌ Debe devolver 404 si el usuario (:uid) no existe", async () => {
      const response = await request(BASE_URL).post(
        `/api/adoptions/${nonExistentId}/${nonExistentId}`,
      );
      expect(response.status).to.equal(404);
      expect(response.body).to.have.property("status", "error");
      expect(response.body.error.toLowerCase()).to.include("user");
    });

    it("❌ Debe devolver 404 si la mascota (:pid) no existe", async () => {
      const usersRes = await request(BASE_URL).get("/api/users");
      const users = usersRes.body.payload;

      if (!users || users.length === 0) {
        console.log("    ⚠️  Sin usuarios en BD — test condicional omitido.");
        return;
      }

      const response = await request(BASE_URL).post(
        `/api/adoptions/${users[0]._id}/${nonExistentId}`,
      );
      expect(response.status).to.equal(404);
      expect(response.body).to.have.property("status", "error");
      expect(response.body.error.toLowerCase()).to.include("pet");
    });

    it("❌ Debe devolver 400 si la mascota ya está adoptada", async () => {
      const usersRes = await request(BASE_URL).get("/api/users");
      const users = usersRes.body.payload;
      const adoptionsRes = await request(BASE_URL).get("/api/adoptions");
      const adoptions = adoptionsRes.body.payload;

      if (!users?.length || !adoptions?.length || !adoptions[0].pet) {
        console.log("    ⚠️  Datos insuficientes — test condicional omitido.");
        return;
      }

      const response = await request(BASE_URL).post(
        `/api/adoptions/${users[0]._id}/${adoptions[0].pet}`,
      );
      expect(response.status).to.equal(400);
      expect(response.body).to.have.property("status", "error");
      expect(response.body.error.toLowerCase()).to.include("already adopted");
    });

    it("✅ Debe crear adopción exitosamente con uid y pid válidos", async () => {
      const usersRes = await request(BASE_URL).get("/api/users");
      const users = usersRes.body.payload;
      const petsRes = await request(BASE_URL).get("/api/pets");
      const pets = petsRes.body.payload;

      if (!users?.length || !pets?.length) {
        console.log("    ⚠️  Datos insuficientes — test condicional omitido.");
        return;
      }

      const availablePet = pets.find((p) => !p.adopted);
      if (!availablePet) {
        console.log(
          "    ⚠️  Sin mascotas disponibles — test condicional omitido.",
        );
        return;
      }

      const response = await request(BASE_URL).post(
        `/api/adoptions/${users[0]._id}/${availablePet._id}`,
      );

      expect(response.status).to.equal(200);
      expect(response.body).to.have.property("status", "success");
      expect(response.body).to.have.property("message", "Pet adopted");
    });
  });
});
