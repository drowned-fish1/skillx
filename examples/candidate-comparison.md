# 多候选比较示例

任务：根据当前项目生成软件著作权申请材料。

能力请求：`software_copyright_document_generation`（详见 [capability-request.json](capability-request.json)）。

## 比较表

| 候选 | 来源 | 匹配等级 | 风险等级 | 主要优势 | 主要不足 |
|------|------|----------|----------|----------|----------|
| software-copyright-doc-skill | github:example/software-copyright-doc-skill@a1b2c3d | high | low | 直接面向软著材料，输出类型完全匹配，纯文档流程 | 示例较少 |
| project-doc-generator | github:example/project-doc-generator@e4f5a6b | medium | medium | 文档生成流程成熟，示例丰富 | 面向通用技术文档，需自行补充软著格式要求；要求读取项目全部文件 |
| auto-copyright-bot | github:unknown/auto-copyright-bot@9c8d7e6 | medium | high | 声称全自动生成 | 要求安装依赖并运行脚本，流程不透明 |

## 选择结论

选择 `software-copyright-doc-skill`：

- 匹配等级与最高候选持平，风险等级最低（纯文档，不执行代码）。
- `project-doc-generator` 匹配稍差且要求读取大范围文件，作为备选。
- `auto-copyright-bot` 因流程不透明且要求执行脚本，排除；如用户坚持使用，需按高风险流程确认。

## 选择规则回顾

1. 优先"匹配等级高且风险等级低"。
2. 匹配相近时，选风险更低者。
3. 风险相近时，选文档更完整、流程更清晰者。
4. 不采用第一个搜索结果，除非它同时是唯一候选且通过风险审查。
