#!/usr/bin/env node
// Static scanner for risky Supabase query patterns in src/lib/api and key public pages.
// Patterns detected:
//   1. Wildcard selects: .select('*') or .select("*")
//   2. createSignedUrl fan-out: createSignedUrl inside .map(
//   3. Unbounded list functions: fetch*ForAdmin / fetchAll* without .range( or .limit(
//   4. fetch*Paginated functions that are missing .range(
import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const SCAN_PATHS = [
  "src/lib/api",
  "src/pages/TaiLieuPage.tsx",
  "src/pages/student/CoursesPage.tsx",
  "src/pages/student/CataloguePage.tsx",
];

// Allowlist: intentional findings that have been reviewed.
// Format: { file, line, reason }
const ALLOWLIST = [
  { file: "src/lib/api/courses.ts", pattern: "select('*')", reason: "fetchCourseBySlug: single-row fetch, all columns needed for mapping" },
  { file: "src/lib/api/courses.ts", pattern: "select('*')", reason: "fetchCoursesPaginated: paginated — range() present" },
  { file: "src/lib/api/courses.ts", pattern: "select('*')", reason: "fetchAllCourses: now bounded by .limit(500)" },
  { file: "src/lib/api/chapters.ts", pattern: "select('*')", reason: "fetchChapters: bounded by course_id FK — small result set" },
  { file: "src/lib/api/lessons.ts", pattern: "select('*')", reason: "fetchLessons: bounded by chapter_id FK — small result set" },
  { file: "src/lib/api/exams.ts", pattern: "select('*')", reason: "fetchExamQuestions: bounded by session_id join, no pagination needed" },
  { file: "src/lib/api/exams.ts", pattern: "select('*')", reason: "fetchExamSessionById: single-row select" },
  { file: "src/lib/api/exams.ts", pattern: "select('*')", reason: "fetchMyExamAttempt: single-row select per session" },
  { file: "src/lib/api/exams.ts", pattern: "select('*')", reason: "fetchExamSessionsForAdminPaginated: paginated — range() present" },
  { file: "src/lib/api/exams.ts", pattern: "select('*')", reason: "fetchExamSessionsForAdmin: now bounded by .limit(200)" },
  { file: "src/lib/api/study-materials.ts", pattern: "select('*')", reason: "fetchStudyMaterials: bounded by lesson_id join, small result set" },
  { file: "src/lib/api/study-materials.ts", pattern: "select('*')", reason: "fetchStandaloneStudyMaterialsPaginated: paginated — range() present" },
  { file: "src/lib/api/submissions.ts", pattern: "select('*')", reason: "getSubmission: single-row via .maybeSingle()" },
  { file: "src/lib/api/submissions.ts", pattern: "select('*')", reason: "getSubmissions: bounded by user_id + in(lessonIds)" },
  { file: "src/lib/api/submissions.ts", pattern: "select('*')", reason: "getSubmissionById: single-row via .single()" },
  { file: "src/lib/api/submissions.ts", pattern: "createSignedUrl", reason: "getSubmissionSignedUrls: fan-out is intentional; paths array is bounded by grader view" },
  // False positives — scanner brace-counter fails on functions that reassign `query` before calling .range()
  { file: "src/lib/api/exams.ts", pattern: "fetch*Paginated", reason: "fetchStudentExamSessionsPaginated: .range() present on final query call (scanner false positive)" },
  { file: "src/lib/api/packages.ts", pattern: "fetch*Paginated", reason: "fetchPackagesPaginated: .range() present in chained query (scanner false positive)" },
  { file: "src/lib/api/study-materials.ts", pattern: "fetch*Paginated", reason: "fetchStandaloneStudyMaterialsPaginated: .range() present in chained query (scanner false positive)" },
];

/** @returns {string[]} all TypeScript/TSX files under a directory */
function collectFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(full));
    } else if (entry.name.match(/\.(ts|tsx)$/) && !entry.name.match(/\.test\./)) {
      files.push(full);
    }
  }
  return files;
}

function gatherFiles() {
  const files = [];
  for (const p of SCAN_PATHS) {
    const abs = resolve(ROOT, p);
    try {
      const stat = statSync(abs);
      if (stat.isDirectory()) {
        files.push(...collectFiles(abs));
      } else {
        files.push(abs);
      }
    } catch {
      // file doesn't exist — skip
    }
  }
  return files;
}

export function scanFile(filePath, content) {
  const findings = [];
  const lines = content.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNo = i + 1;
    const rel = relative(ROOT, filePath);

    // Pattern 1: wildcard select
    if (line.includes(".select('*')") || line.includes('.select("*")')) {
      findings.push({ file: rel, line: lineNo, pattern: "select('*')", text: line.trim() });
    }

    // Pattern 2: createSignedUrl inside a .map( block
    if (line.includes("createSignedUrl(")) {
      // Look back up to 5 lines for a .map( opening
      const context = lines.slice(Math.max(0, i - 5), i + 1).join("\n");
      if (context.includes(".map(") || context.includes(".map(async")) {
        findings.push({ file: rel, line: lineNo, pattern: "createSignedUrl", text: line.trim() });
      }
    }
  }

  // Pattern 3: fetch*Paginated function body must contain .range(
  const paginatedFnRe = /export\s+async\s+function\s+(fetch\w*Paginated\w*)\s*\(/g;
  let match;
  while ((match = paginatedFnRe.exec(content)) !== null) {
    const fnName = match[1];
    const startIdx = match.index;
    // Extract function body by finding matching braces
    let depth = 0;
    let bodyStart = content.indexOf("{", startIdx);
    let bodyEnd = bodyStart;
    for (let j = bodyStart; j < content.length; j++) {
      if (content[j] === "{") depth++;
      else if (content[j] === "}") {
        depth--;
        if (depth === 0) { bodyEnd = j; break; }
      }
    }
    const body = content.slice(bodyStart, bodyEnd);
    if (!body.includes(".range(")) {
      const lineNo = content.slice(0, startIdx).split("\n").length;
      const rel = relative(ROOT, filePath);
      findings.push({ file: rel, line: lineNo, pattern: "fetch*Paginated", text: `${fnName}() — missing .range()` });
    }
  }

  // Pattern 4: fetchAll* or fetch*ForAdmin without .range( or .limit(
  const adminFnRe = /export\s+async\s+function\s+((?:fetchAll\w*|fetch\w*ForAdmin))\s*\(/g;
  while ((match = adminFnRe.exec(content)) !== null) {
    const fnName = match[1];
    const startIdx = match.index;
    let depth = 0;
    let bodyStart = content.indexOf("{", startIdx);
    let bodyEnd = bodyStart;
    for (let j = bodyStart; j < content.length; j++) {
      if (content[j] === "{") depth++;
      else if (content[j] === "}") {
        depth--;
        if (depth === 0) { bodyEnd = j; break; }
      }
    }
    const body = content.slice(bodyStart, bodyEnd);
    if (!body.includes(".range(") && !body.includes(".limit(")) {
      const lineNo = content.slice(0, startIdx).split("\n").length;
      const rel = relative(ROOT, filePath);
      findings.push({ file: rel, line: lineNo, pattern: "unbounded-admin-fetch", text: `${fnName}() — missing .range() or .limit()` });
    }
  }

  return findings;
}

function isAllowlisted(finding) {
  return ALLOWLIST.some(
    (a) => finding.file.endsWith(a.file.replace(/\//g, "/")) && finding.pattern === a.pattern
  );
}

// Main runner — only invoked when run as a script, not when imported by tests
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const files = gatherFiles();
  let allFindings = [];

  for (const f of files) {
    const content = readFileSync(f, "utf-8");
    const findings = scanFile(f, content);
    allFindings.push(...findings);
  }

  const nonAllowlisted = allFindings.filter((f) => !isAllowlisted(f));
  const allowlistedCount = allFindings.length - nonAllowlisted.length;

  if (allFindings.length === 0) {
    console.log("✅  No query risk findings.");
  } else {
    console.log(`\nQuery risk findings (${allFindings.length} total, ${allowlistedCount} allowlisted):\n`);
    for (const f of allFindings) {
      const tag = isAllowlisted(f) ? "✅ [allowlisted]" : "⚠️  [review]";
      console.log(`  ${tag}  ${f.file}:${f.line}  ${f.pattern}  —  ${f.text}`);
    }
  }

  if (nonAllowlisted.length > 0) {
    console.error(`\n❌  ${nonAllowlisted.length} non-allowlisted finding(s) require review.\n`);
    process.exit(1);
  } else {
    console.log(`\n✅  All findings are allowlisted. Add new allowlist entries for any safe patterns.\n`);
    process.exit(0);
  }
}
