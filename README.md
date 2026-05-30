# skillx

中文 | [English](README.en.md)

skillx 是一个面向 AI Agent 的元 Skill，用于指导 Agent 在本地没有合适 Skill 时，寻找、评估并临时采用外部 Skill。

一句话介绍：当本地 Skill 不够用时，让 Agent 有章可循。

## 它解决什么问题

随着 Codex、Claude Code、Cursor、Gemini CLI 等 Agent 工具的发展，Skill 正在成为一种重要的能力扩展方式。但 Skill 数量增加后，会出现几个实际问题：

- 本地 Skill 不一定覆盖当前任务。
- 外部 Skill 分散在不同仓库、列表和社区中。
- Agent 需要判断哪个 Skill 更适合当前任务。
- 外部 Skill 可能带来安全、质量和信任风险。
- 用户需要知道 Agent 为什么选择某个 Skill，以及会如何使用它。

skillx 的目标不是完成某个具体业务任务，而是规范 Agent 对外部 Skill 的发现、评估、确认和临时采用过程。

## 核心能力

- 判断当前任务是否需要外部 Skill
- 优先检查当前项目和本地已安装 Skills
- 生成结构化能力请求
- 搜索外部候选 Skill
- 评估候选 Skill 的匹配度
- 识别安全和信任风险
- 在存在风险时请求用户确认
- 生成可解释的 Skill 采用报告
- 以临时参考方式使用外部 Skill

## 适用场景

### 本地缺少特定领域 Skill

用户提出：

> 帮我根据当前项目生成软著申请材料。

Agent 发现本地没有软著材料相关 Skill，于是使用 skillx：

1. 整理能力请求。
2. 搜索本地 Skill。
3. 搜索外部候选 Skill。
4. 读取候选 Skill 文档。
5. 评估匹配度和风险。
6. 生成采用报告。
7. 临时参考最合适的 Skill 完成任务。

### 多个 Skill 都可能适用

用户提出：

> 帮我把这个项目整理成一份技术说明文档。

可能存在 README 生成、技术文档、软著材料、项目总结等多个候选 Skill。skillx 帮助 Agent 比较这些 Skill 的适配度，而不是随意采用第一个搜索结果。

### 外部 Skill 存在风险

用户提出：

> 帮我找一个能自动分析项目安全漏洞的 Skill。

如果候选 Skill 要求执行脚本、安装依赖或读取大范围项目文件，skillx 会要求 Agent 标记风险、说明原因，并在继续前请求用户确认。

## 标准流程

```text
用户提出任务
↓
Agent 判断是否需要 Skill
↓
Agent 检查当前项目和本地 Skills
↓
本地没有合适 Skill
↓
整理结构化能力请求
↓
搜索外部候选 Skill
↓
读取候选 Skill 文档
↓
评估匹配度
↓
评估风险等级
↓
生成 Skill 采用报告
↓
必要时请求用户确认
↓
临时采用候选 Skill 的相关指导
↓
完成任务
↓
记录本次采用过程
```

## 项目结构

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

## 使用方式

把本目录放入 Codex Skills 目录，例如：

```text
~/.codex/skills/skillx
```

也可以在项目中直接引用 `SKILL.md`。

典型提示词：

```text
使用 skillx，帮我寻找一个适合当前任务的外部 Skill，并在采用前说明匹配度和风险。
```

## 示例文件

- [examples/capability-request.json](examples/capability-request.json)：结构化能力请求模板
- [examples/adoption-report.json](examples/adoption-report.json)：Skill 采用报告模板
- [examples/risk-checklist.md](examples/risk-checklist.md)：风险检查清单
- [examples/confirmation-template.md](examples/confirmation-template.md)：用户确认模板

## 安全原则

skillx 不鼓励 Agent 盲目信任外部 Skill。

核心原则是：

- 来源影响排序，不替代审查。
- 中风险、高风险或危险信号需要用户确认。
- 默认只临时参考，不默认永久安装。
- 只采用与当前任务相关的部分。
- 对执行代码、安装依赖、读取密钥、上传文件等操作保持谨慎。

## 项目口号

让 Agent 学会寻找 Skill。

当本地 Skill 不够用时，让 Agent 有章可循。

外部 Skill 发现与采用规范。

