$REPO = "weaver-lab/front-end-test-4hVL"

$issues = @(
  @{ title = "feat: project setup";             file = "1.md" },
  @{ title = "feat: data layer and API routes"; file = "2.md" },
  @{ title = "feat: recipes list page";         file = "3.md" },
  @{ title = "feat: new recipe page";           file = "4.md" },
  @{ title = "feat: ingredients page";          file = "5.md" },
  @{ title = "feat: unit tests";                file = "6.md" },
  @{ title = "feat: e2e tests (Playwright)";    file = "7.md" },
  @{ title = "feat: README and polish";         file = "8.md" },
  @{ title = "feat: deployment (Railway)";      file = "9.md" }
)

foreach ($issue in $issues) {
  $bodyPath = ".github\issue-bodies\$($issue.file)"
  gh issue create --repo $REPO --title $issue.title --label "enhancement" --body-file $bodyPath
  Write-Host "Created: $($issue.title)"
}

Write-Host ""
Write-Host "All 9 issues created."
