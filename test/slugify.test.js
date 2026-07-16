"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const slugify = require("../src/index");

test("basic slug", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("collapses whitespace and punctuation", () => {
  assert.equal(slugify("  Foo --  Bar!!  "), "foo-bar");
});

test("transliterates accents", () => {
  assert.equal(slugify("Crème Brûlée"), "creme-brulee");
});

test("maps symbols", () => {
  assert.equal(slugify("Tom & Jerry"), "tom-and-jerry");
  assert.equal(slugify("Price: 5$"), "price-5dollar");
});

test("custom separator", () => {
  assert.equal(slugify("a b c", { separator: "_" }), "a_b_c");
});

test("preserve case", () => {
  assert.equal(slugify("Hello World", { lower: false }), "Hello-World");
});

test("strict mode drops leftovers", () => {
  assert.equal(slugify("café  #  1", { strict: true }), "cafe-1");
});

test("maxLength truncates without trailing separator", () => {
  assert.equal(slugify("one two three four", { maxLength: 7 }), "one-two");
});

test("throws on non-string", () => {
  assert.throws(() => slugify(42), TypeError);
});
