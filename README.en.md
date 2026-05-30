# skillx

[中文](README.md) | English

skillx is a meta-skill for AI agents. It guides an agent to discover, evaluate, and temporarily adopt external Skills when local Skills do not cover the current task.

Short version: teach agents how to find Skills safely.

## What It Solves

As Codex, Claude Code, Cursor, Gemini CLI, and similar agent tools evolve, Skills are becoming a common way to extend agent capability. But a growing Skill ecosystem creates practical problems:

- Local Skills may not cover the current task.
- External Skills are scattered across repositories, lists, and communities.
- Agents need a way to choose the most suitable Skill.
- External Skills can introduce security, quality, and trust risks.
- Users need an explainable process for why a Skill was selected and how it will be used.

skillx does not solve a specific business task directly. It standardizes how agents discover, assess, confirm, and temporarily adopt external Skills.

## Core Capabilities

- Decide whether the current task needs an external Skill
- Check project-local and locally installed Skills first
- Build a structured capability request
- Search for external candidate Skills
- Assess candidate match quality
- Identify safety and trust risks
- Ask for user confirmation when risk is present
- Generate an explainable adoption report
- Use external Skills as temporary references

## Example Scenarios

### Missing Domain Skill

User request:

> Generate software copyright application materials from the current project.

The agent cannot find a local Skill for this domain, so it uses skillx to structure the capability need, search candidate Skills, inspect their documentation, assess match and risk, generate an adoption report, and temporarily reference the best candidate.

### Multiple Possible Skills

User request:

> Turn this project into a technical documentation package.

README generation, technical documentation, software copyright, and project summary Skills may all appear relevant. skillx guides the agent to compare them instead of picking the first search result.

### Risky External Skill

User request:

> Find a Skill that can automatically analyze this project for security vulnerabilities.

If a candidate Skill requires script execution, dependency installation, or broad project access, skillx tells the agent to mark the risk, explain the reason, and request user confirmation before continuing.

## Workflow

```text
User gives a task
↓
Agent decides whether a Skill is needed
↓
Agent checks current project and local Skills
↓
No suitable local Skill exists
↓
Build a structured capability request
↓
Search external candidate Skills
↓
Read candidate Skill documentation
↓
Assess match level
↓
Assess risk level
↓
Generate a Skill adoption report
↓
Ask for user confirmation when needed
↓
Temporarily reference the selected Skill
↓
Complete the task
↓
Record the adoption process
```

## Project Structure

```text
skillx/
  SKILL.md
  README.md
  README.en.md
  agents/
    openai.yaml
  examples/
    capability-request.json
    adoption-report.json
    risk-checklist.md
    confirmation-template.md
```

## Usage

Place this folder in a Codex Skills directory, for example:

```text
~/.codex/skills/skillx
```

You can also reference `SKILL.md` directly from a project.

Example prompt:

```text
Use skillx to find an external Skill for this task, and explain the match level and risk before adopting it.
```

## Example Files

- [examples/capability-request.json](examples/capability-request.json): structured capability request template
- [examples/adoption-report.json](examples/adoption-report.json): Skill adoption report template
- [examples/risk-checklist.md](examples/risk-checklist.md): risk checklist
- [examples/confirmation-template.md](examples/confirmation-template.md): user confirmation template

## Safety Model

skillx does not encourage agents to blindly trust external Skills.

Core rules:

- Source affects ranking, not approval.
- Medium risk, high risk, or dangerous signals require user confirmation.
- External Skills are temporary references by default.
- Only task-relevant parts should be adopted.
- Code execution, dependency installation, secret access, and file upload require caution.

