<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-compensation-leveling-bands.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-compensation-leveling-bands'
)

$ErrorActionPreference = 'Stop'
$SkillId = '438'
$SkillSlug = 'prj-compensation-leveling-bands'
$RepoUrl = 'https://github.com/vbc-official/prj-compensation-leveling-bands.git'

$RequiredInputs = @(
    @{ Field = 'Job Family & Org Size'; Detail = 'Function(s) covered (e.g., Engineering, Ops, Product) and current headcount.' },
    @{ Field = 'Market Benchmark Data'; Detail = 'Target market percentile (e.g., P50 or P65) and geographic pay differentials.' },
    @{ Field = 'Current Roster & Pay'; Detail = 'Anonymized current levels, titles, and base/total comp for equity audit.' },
    @{ Field = 'Compensation Philosophy'; Detail = 'Mix of base, bonus, and equity, plus budget constraints.' }
)
$Checklist = @(
    'Dual-track Career Ladder & Leveling Matrix (4 dimensions across all levels).',
    'Salary Band table (Min, Midpoint, Max, Range Spread) per level and geo tier.',
    'Compa-Ratio Equity Audit sheet with remediation budget estimate.',
    'Manager FAQ and Compensation Philosophy one-pager.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing Transparent Career Ladders, Leveling, and Salary Bands'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
