
const { test } = require("node:test");
const assert = require("node:assert");
const { getProjectInfo } = require("./project");

test("getProjectInfo returns the correct project information", () => {
  const info = getProjectInfo();

  assert.strictEqual(info.project, "PPIT 2 - GitHub Actions");
  assert.strictEqual(info.student, "Web Programming Student");
  assert.strictEqual(
    info.message,
    "Week 4 JavaScript project runs successfully!"
  );
});
