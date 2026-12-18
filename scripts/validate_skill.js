#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "438",
  "slug": "prj-compensation-leveling-bands",
  "title": "Designing Transparent Career Ladders, Leveling, and Salary Bands",
  "description": "Creates structured career ladders with distinct IC and management tracks, objective leveling criteria, and market-benchmarked compensation bands with compa-ratio governance.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Job Family & Org Size",
      "detail": "Function(s) covered (e.g., Engineering, Ops, Product) and current headcount."
    },
    {
      "field": "Market Benchmark Data",
      "detail": "Target market percentile (e.g., P50 or P65) and geographic pay differentials."
    },
    {
      "field": "Current Roster & Pay",
      "detail": "Anonymized current levels, titles, and base/total comp for equity audit."
    },
    {
      "field": "Compensation Philosophy",
      "detail": "Mix of base, bonus, and equity, plus budget constraints."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Level Architecture and Dual Tracks",
      "actions": [
        "Establish 5-7 clear levels (e.g., L1 Associate through L6 Principal/Director) with parallel IC and Manager branches starting at L4/M1.",
        "Standardize titles across departments so L4 means the same organizational weight everywhere."
      ]
    },
    {
      "stepTitle": "Write Objective Leveling Matrix Criteria",
      "actions": [
        "Define observable behavioral anchors per level across 4 dimensions: Scope of Impact, Autonomy/Ambiguity, Technical/Domain Craft, and Leadership/Influence.",
        "Ensure clear step-up deltas between adjacent levels to eliminate promotion ambiguity."
      ]
    },
    {
      "stepTitle": "Construct Market-Benchmarked Salary Bands",
      "actions": [
        "Anchor each level's midpoint to the target market percentile (e.g., P50).",
        "Set band spread (typically +/-15% to +/-20% around midpoint, or 30-40% total range width) and overlap (10-15%) between adjacent levels."
      ]
    },
    {
      "stepTitle": "Audit Current Employee Compa-Ratios",
      "actions": [
        "Calculate Compa-Ratio = Current Salary / Band Midpoint for every employee.",
        "Identify under-paid outliers (Compa-Ratio < 0.85) and red-circled outliers (> 1.15) for remediation planning."
      ]
    },
    {
      "stepTitle": "Publish Ladder and Governance Rules",
      "actions": [
        "Document transparent band-placement rules for new hires (e.g., 0.85-1.00 compa-ratio) and promotion raise minimums.",
        "Share the career ladder openly with all staff and train managers to explain band positioning."
      ]
    }
  ],
  "rules": [
    "Compa-Ratio Formula: Compa-Ratio = Employee Base Salary / Level Band Midpoint.",
    "Band Width Formula: Range Spread = (Band Max - Band Min) / Band Min (standard 30-40% for mid/senior roles).",
    "New Hire Placement Rule: place new hires between 0.85 and 1.00 compa-ratio to preserve room for in-band merit growth."
  ],
  "pitfalls": [
    "Creating tiny 10% band spreads that force premature title promotions just to give someone a raise.",
    "Allowing 'title inflation' in lieu of pay, which breaks leveling integrity across teams.",
    "Publishing career ladders without training managers on how to evaluate evidence against them."
  ],
  "checklist": [
    "Dual-track Career Ladder & Leveling Matrix (4 dimensions across all levels).",
    "Salary Band table (Min, Midpoint, Max, Range Spread) per level and geo tier.",
    "Compa-Ratio Equity Audit sheet with remediation budget estimate.",
    "Manager FAQ and Compensation Philosophy one-pager."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
