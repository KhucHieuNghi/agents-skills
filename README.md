# Agent Skills V1

This repository builds a curated catalog for **Codex** and **Claude Code**. It
has two product types:

| Type               | Contract                                                                                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Upstream Skill** | A public skill grouped by topic and recorded with its canonical repository, exact Git commit, skill path, SHA-256 tree digest, license, attribution, and local change history. |
| **Solution Skill** | A customer-facing workflow with its own semantic version, outcome, entrypoint, ordered components, quality gates, and a release lock.                                          |

The first V1 Solution Skill is [`codebase-onboarding`](solutions/codebase-onboarding.yaml).
Its entrypoint is [`codebase-onboarding-c4`](skills/codebase-onboarding-c4/SKILL.md),
supported by `html-docs-standard` and a pinned Hallmark snapshot. It produces
an evidence-backed Product/Business and C4 engineering onboarding handoff led
by journey, context, container, component, lifecycle, and sequence diagrams.
The catalog also contains separately versioned solutions and discovery profiles;
their individual release records define acceptance and limits.

The [NKSkills landing](https://nkskills.getgroove.me) introduces the Solution
Skills in English and Vietnamese, with their different release statuses. Its
primary action shows and copies a codebase-onboarding starter prompt for Codex
or Claude Code. The landing and host guides explain how another user builds,
installs, and invokes a skill from GitHub source; [the site source](site/README.md)
documents Cloudflare deployment and verification.

The [NKSkills design system](DESIGN.md) records the approved theme, typography,
color roles, and component rules for NKSkills-owned pages and materials.
Customer-generated content follows its own brand profile.

Project-specific agent roles are defined separately for
[Codex](docs/guides/codex.md) and [Claude Code](docs/guides/claude-code.md).
The local [`eraser-diagrams`](.agents/skills/eraser-diagrams/SKILL.md) authoring
skill is available to both hosts. Its historical upstream revision is not
recoverable from the old installation lock, so it is not a released Solution
Skill component; see the [provenance note](docs/research/eraser-diagrams-local.md).

[`problem-presentation@0.1.0`](solutions/problem-presentation.yaml) is a second,
**evaluation-stage** Solution Skill for one evidence-backed decision deck. It
combines the original [presentation workflow](skills/problem-presentation/SKILL.md)
and [brand adapter](skills/presentation-brand/SKILL.md) with pinned public
Visual Explainer and Diagram Design. It asks once for a company name and
official URL; if neither is available, it marks a generated identity as
provisional. The output contract is offline HTML, a browser-printed PDF, and
PDF provenance. Read the [evaluation record](docs/research/problem-presentation-solution-evaluation.md)
before treating the candidate as customer-ready.

## Enterprise Landing Page

[`enterprise-landing-page@0.1.0`](https://github.com/KhucHieuNghi/agents-skills/blob/160b3079a25342020b1ac2d154bdb83cfea40485/solutions/enterprise-landing-page.yaml)
is the previous pilot with one installable skill for Codex and Claude Code.
It brings together adapted Frontend Design, Taste Skill, Hallmark, Copywriting
and Impeccable guidance for branded campaign pages. It delivers a local preview
and a Markdown and JSON handoff, with support for English and Vietnamese briefs.
See the [installation and usage guide](docs/guides/enterprise-landing-page.md)
for the evaluation criteria and owner decisions. This checkout also contains
the [`0.3.0` unreleased candidate manifest](solutions/enterprise-landing-page.yaml),
which adds a visual system reference to the `0.2.0` public evaluation candidate.

## Content search audit

The current source branch builds an **unpublished 0.3.4 evaluation candidate**
with enterprise intake/state foundations. Full enterprise modules and acceptance
remain in development; see the [implementation plan](docs/plans/website-audit-enterprise.md).
Use the immutable tag/archive below for the released 0.2.0 product.

[`content-search-audit@0.2.0`](solutions/content-search-audit.yaml) packages five
reviewed upstream methods behind one customer skill for content quality, SEO,
AIO, AEO and GEO. Invoke `$content-search-audit` in Codex or
`/content-search-audit` in Claude Code. It retains evidence and explicit partial
coverage, with HTML, Markdown and CSV reports. This official release requires
independent review of claims, rule applicability, recommendations, quotations,
links and coverage before using its conclusions. It does not promise unattended
correctness, a default execution guard or search-performance improvements. See the
[release record and installation](docs/releases/content-search-audit-0.2.0.md)
for hashes, known limits and owner-authorized publication status.
See the [Vietnamese install and usage guide](docs/guides/content-search-audit-install.md)
for Codex, Claude Code and the public-URL pilot.

## Technical V1 workflow

The author builds an immutable, self-contained release. A customer receives a
CLI archive with bundled runtime dependencies, a Solution Skill archive, and
their separately recorded hashes. The target machine does not need this
repository, npm registry access, or live access to the public upstream when
installing the release.

### Author: inspect and build

Node.js 22 or later, npm, and Git are required. From this repository:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
node dist/cli.js check-upstreams --fail-on-update
node dist/cli.js build-solution codebase-onboarding \
  --output build/codebase-onboarding-1.1.0
npm pack --pack-destination build
```

`build-solution` prints the release directory digest, archive path, and archive
digest. The generated `build/` directory is ignored by Git. Preserve those
hashes in the release record delivered to customers. A source update changes
neither the pinned commit nor an existing Solution Skill version; review the
diff, license, behavior, and hashes before releasing a new version.

The archive contains `solution-release.json`, component folders under
`skills/`, `NOTICE.md`, the product `LICENSE`, and the pinned upstream license
text. The release can be rebuilt from this repository and the recorded public
commit. See the [technical release guide](docs/guides/technical-v1.md).

### Customer: install without the authoring checkout

Verify the CLI and Solution Skill archive hashes against a release record
received separately. Install the delivered CLI archive into a local prefix,
then extract the Solution Skill archive:

```bash
cli_home=/absolute/path/to/local-cli
cli_archive=/absolute/path/to/agent-skills-cli-1.3.0.tgz
solution_archive=/absolute/path/to/agent-skills-solution-codebase-onboarding-1.1.0.tgz
release_extract=/absolute/path/to/local-release-extraction
target_project=/absolute/path/to/project
release_digest=<publisher-provided-release-directory-digest>

npm install --prefix "$cli_home" --offline --no-audit --ignore-scripts "$cli_archive"
mkdir -p "$release_extract"
tar -xzf "$solution_archive" -C "$release_extract"
node "$cli_home/node_modules/agent-skills-cli/dist/cli.js" install-solution \
  --release "$release_extract/package" \
  --digest "$release_digest" \
  --project "$target_project" \
  --target codex,claude-code
```

The installer checks the release fingerprint, each skill and license notice,
then copies canonical skills into the project. Codex reads `.agents/skills/`;
Claude Code receives links in `.claude/skills/`. The installed Solution Skill
version and component hashes are recorded in `.agent-skills/installed.json`.
Existing skills are not overwritten.

For a later approved release, run `upgrade-solution` with the new release
directory and digest. It requires a higher Solution Skill version and refuses
to replace locally modified installed skills.

To run onboarding, check `codegraph --version`, `rtk --version`, and
`codegraph status` in the target project. Open a new Codex or Claude Code task
at that root and invoke `$codebase-onboarding-c4` in Codex or
`/codebase-onboarding-c4` in Claude Code. Follow the
[real-project runbook](skills/codebase-onboarding-c4/references/real-project-usage.md)
and [integration guide](docs/codebase-onboarding-integration.html). Markdown
remains the source of truth for generated onboarding documents; after approved
artifact creation, run `verify-onboarding-workspace.mjs`.

## Catalog development

The generic `catalog`, `pull`, `validate`, `recommend`, `apply`, and
`apply-profile` commands remain useful for discovery and experiments. They do
not create a versioned Solution Skill release. A catalog-relative bundled
source resolves beside the catalog file, so `apply-profile` can be invoked
from another project with an explicit `--catalog` path. The pinned Hallmark
source in the checked-in catalog is staged at its exact commit.

The [Upstream Skill records](catalog.yaml) include Hallmark, Archify, Diagram
Design, Visual Explainer, design-taste-frontend, Impeccable, and the public `html-slides`
reference. Archify is a
discovery candidate, Diagram Design and Visual Explainer are locked in the
presentation candidate, and neither changes the onboarding V1 release.
The [Taste Skill source review](docs/research/taste-skill-upstream.md) records
the pinned `design-taste-frontend` skill, its source-folder name mapping, and
its authoring-only status. The current primary Taste Skill repository contains
one skill; its earlier variants live in separate repositories and are not
implicitly part of this catalog entry.
The [Impeccable review](docs/research/impeccable-upstream.md) pins its distinct
Codex and Claude Code builds. Taste Skill followed by Impeccable is the
product owner's recommended website-authoring practice: establish direction,
then critique and refine the result. Its quality advantage has not been
measured here, and the current shared-folder installer does not yet package
Impeccable for customers.
The [security collection](docs/research/security-upstreams.md) tracks public sources including Cloudflare Security Audit, Sentry Security Review,
Addy Osmani Security and Hardening, OpenAI Security Best Practices, and two Codex Security workflows. These
are version-pinned discovery entries, not a released security Solution Skill.
Their license, packaging, sandbox, and host-compatibility gates remain open.
`html-slides` in this
repository is a rewrite; its original derivation commit is unknown and the
presentation profile is not a V1 commercial release. A scheduled GitHub Actions
check compares the skill folder at remote HEAD with the pinned digest. Updates
require review and a new Solution Skill release; they are never installed
automatically.

## Scope and license

The technical V1 artifacts can be built, transferred, installed, and upgraded.
The business workflow still determines access control, pricing, distribution
channel, and customer terms. This repository is under [MIT](LICENSE); each
public source retains its own license and attribution in a release. No other
coding-agent target is supported.
