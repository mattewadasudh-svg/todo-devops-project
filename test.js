const test = require("node:test");
const assert = require("node:assert");
const app = require("./server");

test("POST /todos returns 400 when task is missing", async () => {
  const server = app.listen(0);
  const port = server.address().port;

  try {
    const response = await fetch(`http://localhost:${port}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const data = await response.json();

    assert.strictEqual(response.status, 400);
    assert.strictEqual(data.error, "Task text is required");
  } finally {
    server.close();
  }
});
