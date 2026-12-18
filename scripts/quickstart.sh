#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="438"
SKILL_SLUG="prj-compensation-leveling-bands"
REPO_URL="https://github.com/vbc-official/prj-compensation-leveling-bands.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Job Family & Org Size" "Function(s) covered (e.g., Engineering, Ops, Product) and current headcount."
  printf '  - %s: %s\n' "Market Benchmark Data" "Target market percentile (e.g., P50 or P65) and geographic pay differentials."
  printf '  - %s: %s\n' "Current Roster & Pay" "Anonymized current levels, titles, and base/total comp for equity audit."
  printf '  - %s: %s\n' "Compensation Philosophy" "Mix of base, bonus, and equity, plus budget constraints."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Dual-track Career Ladder & Leveling Matrix (4 dimensions across all levels)."
  printf '%s\n' "2. [ ] Salary Band table (Min, Midpoint, Max, Range Spread) per level and geo tier."
  printf '%s\n' "3. [ ] Compa-Ratio Equity Audit sheet with remediation budget estimate."
  printf '%s\n' "4. [ ] Manager FAQ and Compensation Philosophy one-pager."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
