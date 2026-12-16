import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { projectIds, technologies } from "../content/projects.ts";

function keyShape(value) {
  if (Array.isArray(value)) return value.map(keyShape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, keyShape(entry)]));
  }
  return typeof value;
}

test("content fixtures match both sources and preserve project order and required copy", () => {
  const expected = ["hvac-saas", "velika-morava", "local-restaurant", "single-product",
    "soundproof-creations", "monitor-invoice"];
  assert.deepEqual(projectIds, expected);
  assert.deepEqual(Object.keys(technologies), expected);

  const translations = ["en", "sr"].map((language) => {
    const source = readFileSync(`docs/portfolio/COPY_${language.toUpperCase()}.md`, "utf8");
    const content = JSON.parse(readFileSync(`content/${language}.json`, "utf8"));
    assert.deepEqual(content, JSON.parse(source.split("```json")[1].split("```")[0]));
    assert.deepEqual(content.projects.map((project) => project.id), expected);
    for (const [index, project] of content.projects.entries()) {
      for (const key of ["title", "subtitle", "type", "summary"]) assert.ok(project[key].trim());
      assert.ok(project.details.length && project.details.every((detail) => detail.trim()));
      if (index >= 2) assert.ok(project.learning.trim());
    }
    return content;
  });
  const normalize = (content) => ({
    ...content, projects: content.projects.map(({ details, ...project }) => ({
      ...project, details: details.join(" "),
    })),
  });
  assert.deepEqual(keyShape(normalize(translations[0])), keyShape(normalize(translations[1])));
});
