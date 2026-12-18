#!/usr/bin/env python3
"""Python runner and input validator for prj-compensation-leveling-bands."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
