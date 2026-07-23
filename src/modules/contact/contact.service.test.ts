import assert from "node:assert/strict";
import test from "node:test";
import { buildContactEmailOptions } from "../../utils/mailer";

test("buildContactEmailOptions sends the message to your inbox", () => {
  const options = buildContactEmailOptions({
    name: "Alice",
    email: "alice@example.com",
    subject: "Project inquiry",
    message: "Hello, I would love to work together.",
  });

  assert.equal(options.to, "sultan.seam23@gmail.com");
  assert.match(options.subject ?? "", /New contact message/i);
  assert.match(options.text ?? "", /Alice/);
  assert.match(options.html ?? "", /alice@example.com/);
});
