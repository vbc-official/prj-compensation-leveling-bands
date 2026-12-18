# Designing Transparent Career Ladders, Leveling, and Salary Bands (Thiết kế lộ trình nghề nghiệp, phân bậc Leveling và dải lương minh bạch)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-compensation-leveling-bands` | **License:** MIT

- **EN:** Creates structured career ladders with distinct IC and management tracks, objective leveling criteria, and market-benchmarked compensation bands with compa-ratio governance.
- **VI:** **Thiết kế lộ trình nghề nghiệp, phân bậc Leveling và dải lương minh bạch** - Xây dựng khung năng lực tách biệt hai nhánh chuyên gia và quản lý, tiêu chí phân bậc khách quan và dải lương tham chiếu thị trường kèm quản trị compa-ratio.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Designing Transparent Career Ladders, Leveling, and Salary Bands** (**Thiết kế lộ trình nghề nghiệp, phân bậc Leveling và dải lương minh bạch**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- A growing company has ad-hoc job titles and inconsistent pay for similar roles, creating retention and equity risks.
- Building dual-track career progression so senior individual contributors do not have to become managers to advance.
- Preparing annual compensation reviews and needing clear rules for band placement, raises, and promotions.

**Sample Prompts (EN / VI):**
- *"Use `prj-compensation-leveling-bands` to execute Designing Transparent Career Ladders, Leveling, and Salary Bands for my current project."*
- *"Áp dụng skill `prj-compensation-leveling-bands` (Thiết kế lộ trình nghề nghiệp, phân bậc Leveling và dải lương minh bạch) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Designing Transparent Career Ladders, Leveling, and Salary Bands."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Pay the role and level, not negotiation leverage: consistent bands protect internal equity and trust.
- Differentiate levels by Scope, Autonomy, Ambiguity, and Impact - not by years of tenure.
- Provide parallel IC and Management tracks with equivalent compensation ceilings at senior levels.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Job Family & Org Size** | Function(s) covered (e.g., Engineering, Ops, Product) and current headcount. |
| **Market Benchmark Data** | Target market percentile (e.g., P50 or P65) and geographic pay differentials. |
| **Current Roster & Pay** | Anonymized current levels, titles, and base/total comp for equity audit. |
| **Compensation Philosophy** | Mix of base, bonus, and equity, plus budget constraints. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Job Family & Org Size": "<Function(s) covered (e.g., Engineering, Ops, Pro>",
  "Market Benchmark Data": "<Target market percentile (e.g., P50 or P65) and >",
  "Current Roster & Pay": "<Anonymized current levels, titles, and base/tota>",
  "Compensation Philosophy": "<Mix of base, bonus, and equity, plus budget cons>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define Level Architecture and Dual Tracks
  - Establish 5-7 clear levels (e.g., L1 Associate through L6 Principal/Director) with parallel IC and Manager branches starting at L4/M1.
  - Standardize titles across departments so L4 means the same organizational weight everywhere.

### Step 2: Write Objective Leveling Matrix Criteria
  - Define observable behavioral anchors per level across 4 dimensions: Scope of Impact, Autonomy/Ambiguity, Technical/Domain Craft, and Leadership/Influence.
  - Ensure clear step-up deltas between adjacent levels to eliminate promotion ambiguity.

### Step 3: Construct Market-Benchmarked Salary Bands
  - Anchor each level's midpoint to the target market percentile (e.g., P50).
  - Set band spread (typically +/-15% to +/-20% around midpoint, or 30-40% total range width) and overlap (10-15%) between adjacent levels.

### Step 4: Audit Current Employee Compa-Ratios
  - Calculate Compa-Ratio = Current Salary / Band Midpoint for every employee.
  - Identify under-paid outliers (Compa-Ratio < 0.85) and red-circled outliers (> 1.15) for remediation planning.

### Step 5: Publish Ladder and Governance Rules
  - Document transparent band-placement rules for new hires (e.g., 0.85-1.00 compa-ratio) and promotion raise minimums.
  - Share the career ladder openly with all staff and train managers to explain band positioning.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Compa-Ratio Formula: Compa-Ratio = Employee Base Salary / Level Band Midpoint.
- Band Width Formula: Range Spread = (Band Max - Band Min) / Band Min (standard 30-40% for mid/senior roles).
- New Hire Placement Rule: place new hires between 0.85 and 1.00 compa-ratio to preserve room for in-band merit growth.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Creating tiny 10% band spreads that force premature title promotions just to give someone a raise.
- [!] Allowing 'title inflation' in lieu of pay, which breaks leveling integrity across teams.
- [!] Publishing career ladders without training managers on how to evaluate evidence against them.

### Verification Checklist
- [ ] Dual-track Career Ladder & Leveling Matrix (4 dimensions across all levels).
- [ ] Salary Band table (Min, Midpoint, Max, Range Spread) per level and geo tier.
- [ ] Compa-Ratio Equity Audit sheet with remediation budget estimate.
- [ ] Manager FAQ and Compensation Philosophy one-pager.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-compensation-leveling-bands.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-compensation-leveling-bands` (Windows) or `~/.gemini/config/plugins/prj-compensation-leveling-bands` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-compensation-leveling-bands/` into `.agents/skills/prj-compensation-leveling-bands` or `.claude/skills/prj-compensation-leveling-bands`.

### Repository Layout / Cấu trúc tệp
```text
prj-compensation-leveling-bands/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-compensation-leveling-bands/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
