import test from "node:test";
import assert from "node:assert/strict";
import { INITIAL_PROJECTS } from "./portfolio-data";
import {
  buildMailtoHref,
  filterProjects,
  formatShortDate,
  getCategoryCounts,
  mergeGitHubMetadata,
  validateContactInput,
} from "./portfolio-utils";

test("filterProjects filters by category and search query accurately", () => {
  const all = filterProjects(INITIAL_PROJECTS, "All");
  assert.equal(all.length, INITIAL_PROJECTS.length);

  const tsOnly = filterProjects(INITIAL_PROJECTS, "TypeScript");
  assert.ok(tsOnly.length >= 3);
  assert.ok(tsOnly.every((p) => p.category === "TypeScript"));

  const queueMatch = filterProjects(INITIAL_PROJECTS, "All", "queue");
  assert.equal(queueMatch.length, 1);
  assert.equal(queueMatch[0].id, "queuer");

  const stackMatch = filterProjects(
    INITIAL_PROJECTS,
    "Architecture & .NET",
    "syncfusion"
  );
  assert.equal(stackMatch.length, 1);
  assert.equal(stackMatch[0].id, "enterprise-platform");
});

test("getCategoryCounts sums cleanly to total projects", () => {
  const counts = getCategoryCounts(INITIAL_PROJECTS);
  const sum =
    counts["Architecture & .NET"] +
    counts["TypeScript"] +
    counts["Full-Stack & Mobile"];
  assert.equal(sum, counts.All);
  assert.equal(counts.All, INITIAL_PROJECTS.length);
});

test("mergeGitHubMetadata enriches matching repos and ignores forks", () => {
  const merged = mergeGitHubMetadata(INITIAL_PROJECTS, [
    {
      name: "QueueR",
      description: "A virtual queueing app",
      language: "TypeScript",
      stargazers_count: 14,
      forks_count: 3,
      html_url: "https://github.com/Sanjit12/QueueR",
      pushed_at: "2026-12-01T10:00:00Z",
      fork: false,
    },
    {
      name: "MyOnlineStore",
      description: "Forked copy",
      language: "C#",
      stargazers_count: 99,
      forks_count: 99,
      html_url: "https://github.com/someone/MyOnlineStore",
      pushed_at: "2026-01-01T00:00:00Z",
      fork: true,
    },
  ]);

  const queueR = merged.find((p) => p.id === "queuer");
  assert.equal(queueR?.stars, 14);
  assert.equal(queueR?.forks, 3);
  assert.equal(queueR?.updatedAt, "2026-12-01");

  const store = merged.find((p) => p.id === "my-online-store");
  assert.equal(store?.stars, 1);
});

test("validateContactInput rejects missing or malformed fields and accepts valid input", () => {
  const empty = validateContactInput({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateContactInput({
    name: "Alex",
    email: "not-an-email",
    subject: "Role inquiry",
    message: "We would like to discuss a Staff Engineer role.",
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);

  const valid = validateContactInput({
    name: "  Alex Morgan  ",
    email: " alex@example.com ",
    subject: "  Architecture Consulting ",
    message: "  Interested in discussing a .NET and Angular modernization project. ",
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized.name, "Alex Morgan");
  assert.equal(valid.sanitized.email, "alex@example.com");
});

test("formatShortDate formats ISO dates deterministically", () => {
  assert.equal(formatShortDate("2026-11-30"), "Nov 2026");
  assert.equal(formatShortDate(""), "");
});

test("buildMailtoHref encodes subject and body for static email handoff", () => {
  const href = buildMailtoHref("sanjit.majumdar.201312@gmail.com", {
    name: "Jordan Lee",
    email: "jordan@example.com",
    subject: "Architecture Inquiry",
    message: "Hello Sanjit, let's connect.",
  });
  assert.ok(href.startsWith("mailto:sanjit.majumdar.201312@gmail.com?"));
  assert.ok(href.includes("subject=Architecture%20Inquiry"));
  assert.ok(href.includes("Jordan%20Lee"));
});
