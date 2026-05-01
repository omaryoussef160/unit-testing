const request = require("supertest");
const app = require("..");
const { clearDatabase } = require("../db.connection");

describe("lab testing:", () => {
  const testAgent = request(app);

  const user = {
    name: "Lab User",
    email: "lab@test.com",
    password: "1234567",
  };

  const signupAndLogin = async () => {
    await testAgent.post("/user/signup").send(user);
    const loginRes = await testAgent.post("/user/login").send(user);
    return loginRes.body.data;
  };

  afterEach(async () => {
    await clearDatabase();
  });

  describe("users routes:", () => {
    it("(GET /user/search) should respond with the correct user with the name requested", async () => {
      await testAgent.post("/user/signup").send(user);

      const res = await testAgent
        .get("/user/search")
        .query({ name: user.name });

      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe(user.name);
      expect(res.body.data.email).toBe(user.email);
    });

    it("GET /user/search with invalid name should respond with status 404 and message", async () => {
      const res = await testAgent
        .get("/user/search")
        .query({ name: "Unknown Name" });

      expect(res.status).toBe(404);
      expect(res.body.message).toBeDefined();
    });
  });

  describe("todos routes:", () => {
    it("(PATCH /todo) without title should return 400", async () => {
      const token = await signupAndLogin();

      const createdTodoRes = await testAgent
        .post("/todo")
        .set("authorization", token)
        .send({ title: "Read docs" });

      const res = await testAgent
        .patch(`/todo/${createdTodoRes.body.data._id}`)
        .set("authorization", token)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.message).toBeDefined();
    });

    it("(PATCH /todo) with title should update todo", async () => {
      const token = await signupAndLogin();

      const createdTodoRes = await testAgent
        .post("/todo")
        .set("authorization", token)
        .send({ title: "Old title" });

      const res = await testAgent
        .patch(`/todo/${createdTodoRes.body.data._id}`)
        .set("authorization", token)
        .send({ title: "New title" });

      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe("New title");
      expect(res.body.data._id).toBe(createdTodoRes.body.data._id);
    });

    it("(GET /todo/user) should return user's todos", async () => {
      const token = await signupAndLogin();

      await testAgent.post("/todo").set("authorization", token).send({ title: "todo 1" });
      await testAgent.post("/todo").set("authorization", token).send({ title: "todo 2" });

      const res = await testAgent
        .get("/todo/user")
        .set("authorization", token);

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(2);
    });

    it("(GET /todo/user) empty todos should return message", async () => {
      const token = await signupAndLogin();

      const res = await testAgent
        .get("/todo/user")
        .set("authorization", token);

      expect(res.status).toBe(200);
      expect(res.body.message).toBeDefined();
    });
  });
});