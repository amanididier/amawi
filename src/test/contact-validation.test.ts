import { describe, expect, it } from "vitest";
import { validateContact } from "@/components/amawi/ContactForm";

const ok = { name: "Didier", email: "d@example.com", topic: "General inquiry", message: "Hello Amawi team!" };
describe("contact form validation", () => {
  it("accepts a complete message", () => expect(validateContact(ok)).toEqual({}));
  it("rejects an invalid email", () => expect(validateContact({ ...ok, email: "nope" })).toHaveProperty("email"));
  it("requires a topic", () => expect(validateContact({ ...ok, topic: "" })).toHaveProperty("topic"));
});
