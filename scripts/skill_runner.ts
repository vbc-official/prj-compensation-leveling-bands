import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
