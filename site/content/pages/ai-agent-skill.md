AI coding agents are fast, but when left to their own judgement they produce the same interface: rounded cards with soft shadows, a gradient hero, decorative icons and a dashboard built from containers. Less Is More UI is a design skill that gives an agent a different default: a small, written system it can apply while generating or reviewing a UI.

## What the skill changes

A skill is a set of instructions and references that an AI agent loads as context. This one contains the six axioms, a typographic scale, an 8px spacing system, a neutral palette with one accent colour, component patterns and a review checklist. With it installed, requests such as "build a settings page" or "review this form" are answered with those rules applied by default.

Concretely, the agent learns to:

- **Structure with typography and space first**, and reach for a card or border only when grouping still fails.
- **Use one grid, one spacing scale and one accent colour** instead of inventing values per section.
- **Remove decoration that imitates depth**: gradients, glassmorphism, heavy shadows.
- **Keep interactive elements honest**: a button is a `<button>`, focus states are visible, touch targets are large enough.
- **Review its own output** with the [subtractive pass](/less-is-more-ui/notes/the-subtractive-pass/) and the [design checklist](/less-is-more-ui/docs/checklist/).

## How it works

The skill is plain files: a `SKILL.md` entry point plus linked references for principles, typography, grid, components, responsive behaviour, motion and accessibility. There is no runtime, no plugin and no API key. An agent that can read project instructions can follow it, and a person can read the same files to verify what the agent is doing.

The package also ships as a CSS design system with the same tokens. An agent can apply the reasoning, and a developer can import the stylesheet; both end up with the same spacing scale and colour roles. The [minimalist design system overview](/less-is-more-ui/minimalist-design-system/) covers the CSS side.

## Which agents does it support?

Any agent that reads file-based instructions and project references. It is distributed through the `skills` CLI and tested with agents that follow that convention, including **Claude Code, Codex and Cursor**. Because the rules are written as prose and plain CSS, they also work when pasted directly into a custom prompt or a repository `AGENTS.md` file.

## Install

Open the [Less Is More UI listing on skills.sh](https://www.skills.sh/mendiak/less-is-more-ui/less-is-more-ui) and copy the install command shown there into your terminal.

Then ask your agent for the behaviour you want rather than for a style:

```text
Apply the less-is-more-ui principles to this dashboard.
Prioritise the data, remove decorative containers and establish hierarchy with type.
```

If you only need the stylesheet, install the package instead:

```bash
npm install @mendiak/less-is-more-ui
```

The [getting started guide](/less-is-more-ui/docs/getting-started/) lists every file and import option.

## What the agent can reference

The skill points the agent to short, specific documents rather than a single long prompt:

- [Principles](/less-is-more-ui/docs/principles/): the six axioms every decision is measured against.
- [Typography](/less-is-more-ui/docs/typography/) and [the grid](/less-is-more-ui/docs/grid/): the scales that establish hierarchy.
- [Components](/less-is-more-ui/docs/components/): buttons, inputs, cards, filters and specifications.
- [Responsive](/less-is-more-ui/docs/responsive/) and [animation](/less-is-more-ui/docs/animations/): how the system adapts and moves.
- [Accessibility](/less-is-more-ui/docs/accessibility/) and [anti-patterns](/less-is-more-ui/docs/anti-patterns/): what to guarantee and what to remove.
- [Design process](/less-is-more-ui/docs/process/) and [checklist](/less-is-more-ui/docs/checklist/): a repeatable workflow and review pass.

For large prompts, `llms-full.txt` on this site contains the documentation as plain Markdown, ready for ingestion.

## Why not just a prompt?

A one-off prompt can make a single page look calmer, but it drifts as soon as the session ends or another task begins. A versioned skill keeps the rules consistent across files, features and team members, and it gives the agent references it can consult instead of guessing. The result is less re-prompting and fewer contradictory design decisions in the same codebase.

## Where it fits, and where it does not

The skill is most useful for content sites, documentation, marketing pages, settings and product surfaces where hierarchy and calm matter. It is a poor fit for data-dense dashboards where density is the feature, or for teams that already own a mature design system. The [comparison page](/less-is-more-ui/compare/) covers those cases, and the [FAQ](/less-is-more-ui/faq/) answers licence, maintenance and customisation questions.

Try it on one screen: install the skill, ask your agent to build or review a page, then compare the result with the [case studies](/less-is-more-ui/case-studies/).
