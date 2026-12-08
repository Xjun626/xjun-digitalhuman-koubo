# Xjun-digitalhuman-koubo

> **科技知识科普类数字人口播制作工作流（ChatCut + Antigravity / Claude Skill）**

将科技、AI、软件工具测评或硬核科普内容，一站式制作成 **16:9 暗黑科技风数字人口播成片**，覆盖从选题文案、素材增强提醒、10 秒 Demo 试水验收、全片配音动效拼装到双比例封面与流量包装的完整闭环。

## 核心特色

- **双模式出稿**：自带口播稿直接拆解分幕；只给一个主题，先生成 2–3 套备选口播文案定稿。
- **素材增强提醒**：动手前主动标出哪些分幕补真实截图/对比视频/Logo 效果最好，同时提供纯动效兜底。
- **10 秒首段 Demo 先行验收**：先做前 10 秒含配音、动效、数字人画中画、BGM 和字幕的样片试看，确认定调后再展开全片。
- **零积分友好**：默认本地免费 `edge-tts`（`zh-CN-YunxiaNeural` 原声）+ 免费卡点音效 + 原生高清封面渲染。
- **全套流量包装**：成片验收后同步交付 3:4 竖版 + 4:3 抖音横版固定主页风格封面（可选 16:9 B站横版）、3 套爆款标题、2+2+2 话题标签与置顶首评。

## 目录结构

```text
Xjun-digitalhuman-koubo/
├── SKILL.md                           # 7 步引导式主工作流
├── README.md                          # 项目说明
├── references/
│   ├── visual-and-audio-spec.md       # 安全区、6 大视觉原型、配音与音效规范
│   └── traffic-packaging.md           # 固定主页风格封面、爆款标题与标签策略
└── examples/
    ├── cover-3x4.tsx                  # 固定主页风格 3:4 竖版封面模板（抖音竖版/小红书）
    ├── cover-4x3.tsx                  # 固定主页风格 4:3 横版封面模板（抖音横版）
    └── cover-16x9.tsx                 # 固定主页风格 16:9 横版封面模板（B站/YouTube 可选）
```

## 使用方式

1. 将本仓库放入你的 Agent 技能目录（如 `~/.gemini/config/skills/xjun-digitalhuman-koubo/` 或 `.agents/skills/`）。
2. 在对话中直接发送你的科技科普主题或口播文案，并指定使用 **`Xjun-digitalhuman-koubo`** 即可启动 7 步引导制作。
