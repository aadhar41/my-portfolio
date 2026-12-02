#!/usr/bin/env bash
set -euo pipefail

REPO=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
echo "Setting up GitHub tracking for $REPO"

label() { gh label create "$1" --color "$2" --description "$3" --force >/dev/null; }
label 'phase:planning' '1d76db' 'PRD, design and architecture documents'
label 'phase:setup' '5319e7' 'Tools, environment and scaffolding'
label 'phase:feature' '0e8a16' 'Feature development'
label 'phase:security' 'b60205' 'Authentication and security'
label 'phase:integration' 'fbca04' 'Database, hosting, CI and other integrations'
label 'phase:mcp' 'c5def5' 'Optional MCP connections'
label 'phase:testing' 'd93f0b' 'Testing and QA'
label 'phase:debugging' 'e99695' 'Bug fixes and debugging'
label 'phase:docs' '0075ca' 'Documentation and README'
label 'area:client' 'bfd4f2' 'React front end'
label 'area:server' 'c2e0c6' 'Express API'
label 'area:content' 'fef2c0' 'Copy, data and resume'
label 'optional' 'ededed' 'Skip if time is short'

milestone() {
  gh api "repos/$REPO/milestones" -f title="$1" -f due_on="$2" >/dev/null || echo "Milestone exists: $1"
}
D0='Day 0: Setup';                milestone "$D0" '2026-12-02T18:29:00Z'
D1='Day 1: Plan and documents';   milestone "$D1" '2026-12-03T18:29:00Z'
D2='Day 2: React scaffold';       milestone "$D2" '2026-12-04T18:29:00Z'
D3='Day 3: Page sections';        milestone "$D3" '2026-12-05T18:29:00Z'
D4='Day 4: Atlas and Express';    milestone "$D4" '2026-12-06T18:29:00Z'
D5='Day 5: Models and seed';      milestone "$D5" '2026-12-07T18:29:00Z'
D6='Day 6: Connect React to API'; milestone "$D6" '2026-12-08T18:29:00Z'
D7='Day 7: Track A or B';         milestone "$D7" '2026-12-09T18:29:00Z'
D8='Day 8: Track A or B';         milestone "$D8" '2026-12-10T18:29:00Z'
D9='Day 9: Polish and tests';     milestone "$D9" '2026-12-11T18:29:00Z'
D10='Day 10: Deploy and release'; milestone "$D10" '2026-12-12T18:29:00Z'
D11='Day 11: Buffer and launch';  milestone "$D11" '2026-12-13T18:29:00Z'

PROJECT_NUM=$(gh project create --owner '@me' --title 'Portfolio Sprint' --format json --jq '.number')
gh project link "$PROJECT_NUM" --owner '@me' --repo "$REPO" || true
echo "Created project number $PROJECT_NUM"

issue() {
  local url
  url=$(gh issue create --repo "$REPO" --milestone "$1" --label "$2" --title "$3" \
    --body "Part of $1. Close it with a commit or pull request that says Closes #<number>.")
  gh project item-add "$PROJECT_NUM" --owner '@me' --url "$url" >/dev/null
  echo "$3 -> $url"
}

issue "$D0" 'phase:setup' 'Install Node, Git, VS Code and GitHub CLI'
issue "$D0" 'phase:setup' 'Set Git Bash as terminal and configure Git'
issue "$D0" 'phase:setup' 'Set up GitHub Project views and workflows'

issue "$D1" 'phase:planning,area:content' 'Reconcile dates, years and client names'
issue "$D1" 'phase:planning' 'Write docs/PRD.md'
issue "$D1" 'phase:planning' 'Write docs/DESIGN.md'
issue "$D1" 'phase:planning' 'Write ARCHITECTURE, DATABASE and API docs'
issue "$D1" 'phase:planning,phase:docs' 'Write AGENTS.md and README stub'
issue "$D1" 'phase:planning,area:content' 'Prepare public resume PDF and collect GitHub URLs'

issue "$D2" 'phase:setup,area:client' 'Scaffold Vite React app and clean template'
issue "$D2" 'phase:feature,area:client' 'Add global CSS and sampleData from CV'
issue "$D2" 'phase:feature,area:client' 'Build Section, Header, Hero and About'

issue "$D3" 'phase:feature,area:client' 'Build Skills and Experience sections'
issue "$D3" 'phase:feature,area:client' 'Build Projects section with two groups'
issue "$D3" 'phase:feature,area:client' 'Build Contact and Footer; check responsive layout'

issue "$D4" 'phase:integration,area:server' 'Create Atlas cluster, user and connection string'
issue "$D4" 'phase:setup,area:server' 'Create Express skeleton with health route'
issue "$D4" 'phase:feature,area:server' 'Add error handler, CORS and env files'

issue "$D5" 'phase:feature,area:server' 'Create Mongoose models with category fields'
issue "$D5" 'phase:feature,area:server' 'Create public routes for projects and experience'
issue "$D5" 'phase:feature,area:server' 'Write seed script with CV data'

issue "$D6" 'phase:feature,area:client' 'Add API service and useFetch hook'
issue "$D6" 'phase:feature,area:client' 'Add AsyncSection and connect HomePage to API'
issue "$D6" 'phase:testing' 'Test loading, empty and error states'

issue "$D7" 'phase:security,area:server,optional' 'Track A: admin login with JWT and rate limit'
issue "$D7" 'phase:security,area:server,optional' 'Track A: protected CRUD routes with field whitelist'
issue "$D7" 'phase:docs,area:content,optional' 'Track B: polish README and screenshot for itemapi'
issue "$D7" 'phase:docs,area:content,optional' 'Track B: polish README and screenshot for Laravel Q&A'

issue "$D8" 'phase:feature,area:client,optional' 'Track A: admin login page and dashboard'
issue "$D8" 'phase:testing,optional' 'Track A: route guard and end-to-end test'
issue "$D8" 'phase:docs,area:content,optional' 'Track B: polish README and screenshot for MERN course project'
issue "$D8" 'phase:docs,area:content,optional' 'Track B: pin three repositories on GitHub profile'

issue "$D9" 'phase:feature,area:client' 'SEO metadata and accessibility pass'
issue "$D9" 'phase:testing,area:server' 'Write API tests with supertest'
issue "$D9" 'phase:security' 'Run security checklist and npm audit'
issue "$D9" 'phase:integration,optional' 'Add GitHub Actions CI workflow'
issue "$D9" 'phase:testing' 'Complete docs/QA.md manual checks'

issue "$D10" 'phase:integration,area:server' 'Deploy the API and verify health and projects'
issue "$D10" 'phase:integration,area:client' 'Deploy the front end with VITE_API_URL and rewrite rule'
issue "$D10" 'phase:security' 'Lock down CORS and update meta URLs'
issue "$D10" 'phase:testing' 'Run the production checklist'
issue "$D10" 'phase:docs' 'Write final README and project case studies'
issue "$D10" 'phase:docs' 'Tag v1.0.0'

issue "$D11" 'phase:debugging' 'Fix issues found after launch'
issue "$D11" 'area:content' 'Add live URL to LinkedIn, GitHub profile and resume'
issue "$D11" 'phase:mcp,optional' 'Optional: connect MCP servers'

echo 'Done. Open the project from your GitHub profile, Projects tab.'
