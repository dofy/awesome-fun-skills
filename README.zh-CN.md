# Awesome Fun Skills [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

[English](README.md) | 简体中文

> 有性格、有梗、产出好玩的 Agent Skills，适用于 Claude Code、Codex、Cursor 等 agent。

不收：又一个代码规范 skill。收：改变 agent 说话方式、不再一味顺着你、借用别人的脑子、画画、做动画、发出声音、做游戏、给你算命、待在你桌面上、自我进化的 skill。

<!-- stats -->
**已收录 268 个 skill**，分布在 15 个分类 · 最后统计于 2026-12-29
<!-- /stats -->

## 目录

- [人格与说话方式](#人格与说话方式) (11)
- [直话直说](#直话直说) (7)
- [拷问我](#拷问我) (10)
- [蒸馏一个人](#蒸馏一个人) (14)
- [画点什么](#画点什么) (28)
- [解释与图解](#解释与图解) (29)
- [动画与视频](#动画与视频) (44)
- [声音与音乐](#声音与音乐) (19)
- [游戏素材](#游戏素材) (37)
- [能玩的东西](#能玩的东西) (25)
- [桌面与终端小玩意](#桌面与终端小玩意) (5)
- [设计品味](#设计品味) (19)
- [故事与写作](#故事与写作) (6)
- [占卜与仪式](#占卜与仪式) (7)
- [Skill 玩 Skill](#skill-玩-skill) (7)

## 人格与说话方式

- [answer-me-with-html](https://github.com/QingYunA/answer-me-with-html) - 难题用一页能读的 HTML 回答，而不是一堵文字墙。

  ```bash
  npx skills add QingYunA/answer-me-with-html
  ```

- [anti-defensive-writing](https://github.com/Kiterlin/anti-defensive-writing) - 删掉文字里的含糊和自我辩护。

  ```bash
  npx skills add https://github.com/kiterlin/anti-defensive-writing --skill anti-defensive-writing
  ```

- [antialgorithm](https://github.com/mankidev/antialgorithm) - 起名、文案、海报、UI 这类创作里，先让模型说出自己最平庸的第一直觉，再从项目里找理由偏离它。

  ```bash
  npx skills add mankidev/antialgorithm
  ```

- [be-ambitious](https://github.com/robonuggets/be-ambitious) - 把 Felix Rieseberg 讲的三种野心拆成步骤，让 agent 瞄得比你随手输入的那句更高、更深、更广。
- [caveman](https://github.com/JuliusBrussee/caveman) - why use many token when few token do trick。让 agent 像原始人一样说话，省 token。

  ```bash
  npx skills add https://github.com/juliusbrussee/caveman --skill caveman
  ```

- [humanizer](https://github.com/blader/humanizer) - 抹掉文字里的 AI 味。

  ```bash
  npx skills add https://github.com/blader/humanizer --skill humanizer
  ```

- [Humanizer-zh](https://github.com/op7418/Humanizer-zh) - humanizer 中文版，抹掉中文里的 AI 味。

  ```bash
  npx skills add https://github.com/op7418/humanizer-zh --skill humanizer-zh
  ```

- [muse-talk](https://github.com/nyosegawa/muse-talk) - 在 Muse 里搭一间聊天室，让角色用你选的声音回答，随每句话的情绪切换十种表情（日文）。
- [no_ai_slop_writing_rules](https://github.com/realrossmanngroup/no_ai_slop_writing_rules) - 用 Louis Rossmann 的口吻写作，拒绝 AI 腔。
- [ponytail](https://github.com/DietrichGebert/ponytail) - 让 agent 像全组最懒的资深开发一样思考：最好的代码是没写的代码。

  ```bash
  npx skills add https://github.com/dietrichgebert/ponytail --skill ponytail
  ```

- [warganetizer](https://github.com/dipqi/warganetizer) - 把正式文案改写成印尼网友的口吻，还能针对 TikTok 评论、Threads 回复等场景调整语气。

## 直话直说

- [anti-sycophancy](https://github.com/Telos-evals/anti-sycophancy) - 在输出前拦下四种讨好模式，再用 /sycophancy-check 给漏掉的次数打分。
- [antiagree](https://github.com/antiagree/antiagree) - 像没有利益关系的外部评审一样审你的方案，每条论断标明是事实还是推测，最后给 GO / ITERATE / RETHINK / KILL。

  ```bash
  claude plugin install antiagree@anthropic-plugin-directory
  ```

- [awesome-o](https://github.com/PrecisionUtilityGuild/Awesome-0) - 套着纸箱的机器人：提示词底气再足，生成的代码也只听合约和测试的。

  ```bash
  npx skills add PrecisionUtilityGuild/Awesome-0 --skill awesome-o
  ```

- [frank](https://github.com/huxleyli15/frank) - 不再「你说得对」：先给结论，先把你的想法说强再拆，只认证据不认语气。

  ```bash
  npx skills add huxleyli15/frank
  ```

- [hegel-laozi-skill](https://github.com/bengaochuan/hegel-laozi-skill) - 黑格尔的剑治「风向标」，老子的刹车治「银弹」：回答之前先否定自己一遍。

  ```bash
  npx skills add bengaochuan/hegel-laozi-skill
  ```

- [heizi-shuohua](https://github.com/buttercannfly/heizi-shuohua) - 一个脾气不好的黑盒访客，只拿证据给你的网站、仓库或商业计划打 P0-P3，还能开「上诉法庭」跟你对嘴，外加一面公开的耻辱墙。

  ```bash
  npx skills add buttercannfly/heizi-shuohua
  ```

- [i-have-adhd](https://github.com/ayghri/i-have-adhd) - 别把答案埋在第五段。

  ```bash
  npx skills add https://github.com/ayghri/i-have-adhd --skill i-have-adhd
  ```


## 拷问我

- [dbskill](https://github.com/dontbesilent2025/dbskill) - dontbesilent 风格的毒舌商业诊断。
- [founder-skill](https://github.com/Jakeschincariol/founder-skill) - 照 Hormozi、Thiel、Jobs 训练的董事会，上线前给生意做压力测试。
- [grill-me](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me) - 不停追问，直到你和 agent 对计划的理解完全一致。

  ```bash
  npx skills add https://github.com/mattpocock/skills --skill grill-me
  ```

- [grill-with-ui](https://github.com/jasonku09/grill-with-ui) - 把「拷问」从终端搬到本地网页：每个问题是一张卡片，可以乱序回答、先放着，也可以单独拉出来一条条讨论。
- [learning-opportunities](https://github.com/DrCatHicks/learning-opportunities) - 把 AI 辅助编程变成人的刻意练习。

  ```bash
  npx skills add https://github.com/drcathicks/learning-opportunities --skill learning-opportunities
  ```

- [llm-council](https://github.com/aiwithremy/claude-skills-llm-council) - 五位 AI 顾问互相评审，替你做决定。

  ```bash
  npx skills add https://github.com/aiwithremy/claude-skills-llm-council --skill llm-council
  ```

- [neon-carbon-debate](https://github.com/tianwdong/neon-carbon-debate) - 两个旗舰模型就你的问题正面交锋，用稳态论证、事前验尸和双重关键分歧推进，编排方对双方逐条核查。

  ```bash
  npx skills add tianwdong/neon-carbon-debate
  ```

- [roast-room](https://github.com/nateherkai/roast-room) - 七位名人创业者顾问辩论并吐槽你的商业点子。

  ```bash
  npx skills add https://github.com/nateherkai/roast-room --skill roast-room
  ```

- [socratic-tutor](https://github.com/janestreet/agent_skills/tree/master/socratic-tutor) - Jane Street 的严格家教：先摸底，再画 0–5 级技能图，一次只问一个问题，间隔复习，最后考核。
- [vibe-check](https://github.com/TexasBedouin/vibe-check) - 把模糊想法变成可执行计划，再狠狠拷问一遍。

  ```bash
  npx skills add https://github.com/texasbedouin/vibe-check --skill vibe-check
  ```


## 蒸馏一个人

- [awesome-persona-skills](https://github.com/tmstack/awesome-persona-skills) - 同事、老板、前任、自己、永生.skill 合集。
- [best-minds](https://github.com/Agentchengfeng/best-minds) - 最强大脑：先问世界上谁最懂这个，再用 TA 的视角回答。

  ```bash
  npx skills add https://github.com/agentchengfeng/best-minds --skill best-minds
  ```

- [book-to-skill](https://github.com/virgiliojr94/book-to-skill) - 把技术书 PDF 变成可学习、可查阅的 skill。

  ```bash
  npx skills add https://github.com/virgiliojr94/book-to-skill --skill book-to-skill
  ```

- [cangjie-skill](https://github.com/kangarooking/cangjie-skill) - 仓颉.skill：把书、长视频、播客蒸馏成可执行的 skill。

  ```bash
  npx skills add https://github.com/kangarooking/cangjie-skill --skill cangjie-skill
  ```

- [creator-distill](https://github.com/n4wmachine/creator-distill) - 从 YouTube 视频字幕和演示画面中提炼创作者的经验法则，随新视频更新并记录观点变化。

  ```bash
  npx skills add n4wmachine/creator-distill
  ```

- [cyber-figures](https://github.com/cyber-immortal/cyber-figures) - 赛博人物库，把中文互联网最有辨识度的人物蒸馏成 skill。
- [distilly](https://github.com/titanwings/distilly) - 原"同事.skill"，把同事的思维方式装进 bot。

  ```bash
  npx skills add https://github.com/titanwings/distilly --skill distilly
  ```

- [minimalist-entrepreneur](https://github.com/slavingia/skills) - 把 Sahil Lavingia 的《The Minimalist Entrepreneur》做成 skill。
- [nuwa-skill](https://github.com/alchaincyf/nuwa-skill) - 女娲.skill：蒸馏任何人的心智模型、决策启发式和表达 DNA。
- [persona-distill](https://github.com/LeonYIN-git/PersonaDistill.skill) - 把经授权的聊天记录做成人物 Skill，可以追踪观点随时间的变化，还能查到当时的原话。
- [persona-loop](https://github.com/Eas00000n/persona-loop) - 用真正上线的模型跑几百条回复，让看不到人设的 reviewer agent 一条条盲审，再指出是人设里的哪句话露了馅。
- [writing-dna-skill](https://github.com/larashero3-dotcom/writing-dna-skill) - 写作蒸馏器，复刻任意文风。

  ```bash
  npx skills add https://github.com/larashero3-dotcom/writing-dna-skill --skill writing-dna-skill
  ```

- [xqcstack](https://github.com/lucifertrj/xqcstack) - 从 xQc 的编程直播里提炼出七个技能，其中一个能把边玩边说的试玩反馈整理成编号清单，分给多个 Agent 修复。

  ```bash
  npx skills add https://github.com/lucifertrj/xqcstack
  ```

- [zhangxuefeng-skill](https://github.com/alchaincyf/zhangxuefeng-skill) - 张雪峰.skill，女娲生成的高考志愿、考研、职业规划顾问。

## 画点什么

- [agi-stylist](https://github.com/scpedicini/agi-stylist) - 把文字描述或草图变成可编辑的 16 色复古冒险游戏场景，在浏览器里逐笔绘制。
- [algorithmic-art](https://github.com/anthropics/skills/tree/main/skills/algorithmic-art) - 用 p5.js 做生成艺术，Anthropic 官方。

  ```bash
  npx skills add https://github.com/anthropics/skills --skill algorithmic-art
  ```

- [baoyu-comic](https://github.com/JimLiu/baoyu-skills/tree/main/skills/baoyu-comic) - 将科普或传记素材编成分镜，绘制可逐页修改的漫画，再合并为 PDF。

  ```bash
  npx skills add https://github.com/JimLiu/baoyu-skills --skill baoyu-comic
  ```

- [blender-puffy-icons](https://github.com/bagaspng/blender-puffy-icons-skill) - 用 Blender 捏出圆鼓鼓的黏土图标，渲染成带透明背景的无缝循环动画。
- [canvas-design](https://github.com/anthropics/skills/tree/main/skills/canvas-design) - 输出 PNG 和 PDF 的海报与视觉作品，Anthropic 官方。

  ```bash
  npx skills add https://github.com/anthropics/skills --skill canvas-design
  ```

- [code2image-master](https://github.com/Correr-Zhou/code2image-master) - 用代码绘制海报和插画，再到浏览器工作台里移动图层、改字，或把修改意见直接钉在画面上。
- [digitize-home](https://github.com/Muurrphy/digitize-home) - 用扫描资料和实测尺寸在 Blender 里还原房间，试摆家具，看看柜子摆好后房门还能不能打开。
- [diorama](https://github.com/educlopez/diorama) - 用 SVG、Three.js 和像素艺术技能制作动画微缩世界，输出可交互的独立 HTML。

  ```bash
  npx skills add https://github.com/educlopez/diorama --skill diorama
  ```

- [gc-minimal-zine-poster](https://github.com/LiamGvchi/gc-minimal-zine-poster) - 安静极简的 zine 风海报。
- [guiji-wedding-photo](https://github.com/10291124jcjc-dotcom/guiji-wedding-photo) - 用一张合照或两张单人照制作婚纱照，可从离线选片册里挑选 10 种风格、60 套构图。
- [guizang-yingzao-skill](https://github.com/op7418/guizang-yingzao-skill) - 营造.skill：把中国建筑和旅行照片变成有美术指导的编辑作品。
- [ian-xiaohei-illustrations](https://github.com/helloianneo/ian-xiaohei-illustrations) - 小黑怪诞手绘配图，白底加红橙蓝批注。

  ```bash
  npx skills add https://github.com/helloianneo/ian-xiaohei-illustrations --skill ian-xiaohei-illustrations
  ```

- [ian-xiaohei-scenes](https://github.com/helloianneo/ian-xiaohei-scenes) - 小黑 2.0：实物场景配图和长图故事。

  ```bash
  npx skills add https://github.com/helloianneo/ian-xiaohei-scenes --skill ian-xiaohei-scenes
  ```

- [icon-design](https://github.com/Jaksenc/icon-design) - 按应用已有的图标体系补齐，或从零画一套干净的自定义图标，并用盲评脚本验收。

  ```bash
  npx skills add Jaksenc/icon-design -g
  ```

- [kubai-icons](https://github.com/kubai087/kubai-icons) - 用同一只手画动效图标：每画一个都和已有图标逐项自检，直到整张清单通过。
- [logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) - 从原则、流程到 SVG 手艺的 logo 设计。
- [photo-revival](https://github.com/dacnay816y62-hub/photo-revival) - 把日常照片变成诗意的白纸手绘。

  ```bash
  npx skills add https://github.com/dacnay816y62-hub/photo-revival --skill photo-revival
  ```

- [pixel-art](https://github.com/NousResearch/hermes-agent/tree/main/optional-skills/creative/pixel-art) - 将照片转成 NES、Game Boy 或 PICO-8 配色的像素画，还能添加雨雪效果，导出循环 GIF 或 MP4。

  ```bash
  npx skills add https://github.com/nousresearch/hermes-agent --skill pixel-art
  ```

- [pixelcore](https://github.com/xikhar/pixelcore) - 不拼精灵图，每一帧都用景深层、材质和光照算子现场合成：静帧、海报、角色、无缝循环都能画。

  ```bash
  npx skills add xikhar/pixelcore
  ```

- [ptu](https://github.com/Nan20000515/Photoshop-Retouch-Skill) - 用 Mac 上的 Photoshop 精修人像，保留分层 PSD，并在前后对比图上用中文标出改动。
- [rune](https://github.com/kevintngo/inkloop) - 用深色墨线、宝石色和金色点缀，画出中世纪彩绘手抄本里的奇兽、花体首字母和装饰边框。

  ```bash
  npx skills add kevintngo/inkloop --skill rune
  ```

- [site-to-map](https://github.com/dofy/site-to-map) - 把个人主页或导航站变成折纸风 3D 地图，分类是城，链接是建筑。
- [sketchy](https://github.com/ddkbs/sketchy) - 在 Claude 对话中绘制交互式手绘图，读者可悬停查看细节，逐步跟随讲解。
- [slack-gif-creator](https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator) - 适配 Slack 尺寸的动图，Anthropic 官方。

  ```bash
  npx skills add https://github.com/anthropics/skills --skill slack-gif-creator
  ```

- [travel-memory-sticker-card](https://github.com/carolinaaafy/travel-memory-sticker-card) - 把旅行照片做成可收藏的贴纸卡。

  ```bash
  npx skills add https://github.com/carolinaaafy/travel-memory-sticker-card --skill travel-memory-sticker-card
  ```

- [travel-photo-abstraction](https://github.com/Evianis/travel-photo-abstraction) - 把照片提炼成留白的编辑式抽象画。

  ```bash
  npx skills add https://github.com/evianis/travel-photo-abstraction --skill travel-photo-abstraction
  ```

- [wechat-hongbao](https://github.com/Return7-T/wechat-hongbao) - 把一张照片或一句玩笑做成微信异形红包封面，配上同款气泡挂件，还能预览拆红包的效果。
- [xianxia-visual-director](https://github.com/liyue-aigc/xianxia-visual-director) - 电影感东方仙侠画面、天界和空中巨构。

  ```bash
  npx skills add https://github.com/liyue-aigc/xianxia-visual-director --skill xianxia-visual-director
  ```


## 解释与图解

- [aesthetic-science](https://github.com/wapsyed/aesthetic-science) - 把《Nature》News & Views 的编辑设计体系做成 skill：图形摘要、600 DPI 图表、科普轮播图、幻灯片和单页视觉简报。
- [anatomy](https://github.com/wheresryan22/anatomy) - 真实机器和复杂系统的交互式等距剖面图。

  ```bash
  npx skills add https://github.com/wheresryan22/anatomy --skill anatomy
  ```

- [anim-slides](https://github.com/KehanLiu/anim-slides) - 把一页干巴巴的要点幻灯片做成可贴回演示稿的动态 SVG 图，图上每个标签都来自原幻灯片。

  ```bash
  npx skills add KehanLiu/anim-slides
  ```

- [archify](https://github.com/tt-a1i/archify) - 把任何想法、计划或代码库变成交互图。

  ```bash
  npx skills add https://github.com/tt-a1i/archify --skill archify
  ```

- [archlayers](https://github.com/wei-yuming/archlayers-skill) - 从技术文档里梳理服务之间的调用关系，生成可编辑的 draw.io 架构图和可缩放的 HTML 视图。

  ```bash
  npx skills add wei-yuming/archlayers-skill --skill archlayers -a codex
  ```

- [awesome-ai-viz](https://github.com/gongnyang/awesome-ai-infographics) - 根据要回答的问题和数据结构挑选图表，再把它们排成 HTML 幻灯片或仪表盘。
- [cinematic-deck](https://github.com/romanticamaj/cinematic-deck) - 把一场演讲、一堂课或一份大纲变成有叙事的 3D 电影式讲稿，输出单个离线 HTML，可以一拍一拍地讲，也能当短片播。
- [codebase-to-course](https://github.com/zarazhangrui/codebase-to-course) - 把任意代码库变成交互式单页 HTML 课程。

  ```bash
  npx skills add https://github.com/zarazhangrui/codebase-to-course --skill codebase-to-course
  ```

- [codechart](https://github.com/MiscomLab/codechart) - 把 agent 的计划或改动摘要画成地图和流程图，并回到代码里核对，终端、对话和 HTML 页面都能看。
- [cutaway](https://github.com/Nyxera0x/cutaway) - 一张图片变成会自己拆开的 three.js 三维物体，像爆炸视图一样展开。

  ```bash
  npx skills add Nyxera0x/cutaway -g -a claude-code
  ```

- [diagram-design](https://github.com/cathrynlavery/diagram-design) - 杂志风编辑式图表，45 种类型。

  ```bash
  npx skills add https://github.com/cathrynlavery/diagram-design --skill diagram-design
  ```

- [diagramsmith](https://github.com/Zune2004/diagramsmith) - 在本机画 Mermaid 和手绘白板风格的图，再打包成一个交互式 HTML：能钻进子图、能走导览，还有七种风格可切换。

  ```bash
  npx skills add Zune2004/diagramsmith
  ```

- [drawio-design](https://github.com/MitchStares/drawio-design) - 把图表画成原生可编辑的 draw.io 文件，52 种图型、品牌配置，外加一个技术校验器。

  ```bash
  npx skills add MitchStares/drawio-design
  ```

- [graphify](https://github.com/Graphify-Labs/graphify) - 把代码库连同文档、SQL schema、配置和 PDF 一起变成可查询的知识图谱，本地 AST 解析，每条边都能解释来源。
- [guage-svg-gen](https://github.com/guage1029/guage-svg-gen) - 纯代码生成 SVG 技术图：先写明布局契约，再用结构、语言、色彩 token 和几何四道确定性闸门卡住结果。
- [hdldiagZero](https://github.com/lcapossio/hdldiagZero) - 把 HDL、RTL 或 SoC 架构描述画成干净的 SVG 框图，按时钟域配色，并校验几何确保连线不穿过模块。
- [illustrate](https://github.com/boraiks/illustrate) - 生成可离线查看的交互式 3D 剖面图，转动模型看内部结构，还能调节发动机油门或改变心跳节奏。

  ```bash
  npx skills add boraiks/illustrate
  ```

- [inkworks](https://github.com/Moh4696/inkworks-skill) - 做成工程制图样子的交互式 3D「原理拆解」页面。

  ```bash
  npx skills add Moh4696/inkworks-skill
  ```

- [iso-figure](https://github.com/MrBongoC/ai-iso-skill) - 说一个物件名，回你一个 HTML 文件：编号图板上的细线等轴测图，零件按下去真的会动。
- [knowledge-map-visualizer](https://github.com/lorrainelam/knowledge-map-visualizer) - 把零散笔记整理成交互式知识地图，再挑一个具体结构做成能旋转、能剖开的三维模型。

  ```bash
  npx -y skills add lorrainelam/knowledge-map-visualizer -g -a codex -s knowledge-map-visualizer -s knowledge-visualizer-3d -y
  ```

- [lanshu-animated-architecture-diagram](https://github.com/cclank/lanshu-animated-architecture-diagram) - 手绘风动态架构图。

  ```bash
  npx skills add https://github.com/cclank/lanshu-animated-architecture-diagram --skill lanshu-animated-architecture-diagram
  ```

- [openhop](https://github.com/naorsabag/openhop) - 把自己的代码变成多层级的交互式数据流讲解，本地生成，一跳一跳地走给你看。

  ```bash
  npx openskills install naorsabag/openhop
  ```

- [paper-terrain](https://github.com/alexanderchen/paper-terrain) - 几百年的历史地图做成 3D 纸质地形：28 个地点、可切换的地图版本，还能来一趟带生成音效的导览飞行。
- [stack-diagram](https://github.com/caru-ini/stack-diagram) - 一句话描述你的技术栈，输出带官方 logo 的架构图。

  ```bash
  npx skills add caru-ini/stack-diagram
  ```

- [svgdiagram](https://github.com/tonyzedginidze/svgdiagram) - 把 JSON 数据填进 SVG 模板，在本地画出可编辑的时间线、思维导图和流程图。

  ```bash
  npx skills add tonyzedginidze/svgdiagram
  ```

- [system-atlas](https://github.com/inkboard/system-atlas) - 把架构讨论变成可探索的等距地图集。

  ```bash
  npx skills add https://github.com/inkboard/system-atlas --skill system-atlas
  ```

- [visual-explainer](https://github.com/nicobailon/visual-explainer) - 把 diff、计划、数据表做成好看的 HTML 页面或幻灯片。

  ```bash
  npx skills add https://github.com/nicobailon/visual-explainer --skill visual-explainer
  ```

- [visualize](https://github.com/Aaryan1524/Visualize) - 一句话换一个可交互的 3D 剖面图，或一台布劳恩风格的实体仪器；背后是跑得通的仿真模型，并在无头浏览器里验收过。
- [xg-tech-diagrams](https://github.com/Snailclimb/xg-tech-diagrams) - 两个给技术文章配图的 skill：19 种风格的 AI 技术插图，以及可编辑的 draw.io 流程图。

  ```bash
  npx skills add Snailclimb/xg-tech-diagrams --skill xg-tech-diagrams
  npx skills add Snailclimb/xg-tech-diagrams --skill xg-drawio
  ```


## 动画与视频

- [ajian-motion](https://github.com/Ajian-Motion/ajian-motion) - 用几个关键姿势编排奔跑、挥手等动作，调整节奏并在 3D 视图里预览，导出 JSON 或 BVH。
- [animate](https://github.com/cth9191/animate) - 把分镜做成剪纸、孔版印刷或像素画等风格的动画，用代码绘制画面、合成配乐并导出 MP4。
- [animation-engine](https://github.com/nocodehack/animation-engine) - 把故事拍成竖屏动画短片，用三维镜头跟拍豆子形的小人，字幕逐词对齐旁白。
- [anything2explainer](https://github.com/Vincentwei1021/anything2explainer) - 输入话题，输出带旁白的讲解视频。

  ```bash
  npx skills add https://github.com/vincentwei1021/anything2explainer --skill anything2explainer
  ```

- [banana3-25d-parallax](https://github.com/maobao-ai/banana3-25d-parallax) - 用 Nano Banana 3 把一张平面图拆成 RGBA 分层，再合成 60fps 的 2.5D 视差短片。
- [banana3-3d-poster](https://github.com/maobao-ai/banana3-3d-poster) - 一张产品图或人像变成 60fps 的 3D 空间文字动态海报。
- [beat-story](https://github.com/QuadeFlux/beat-story) - 把故事和本地音乐做成可编辑的二维动画，让角色动作和镜头切换踩准鼓点。
- [blender-cinematic-loops](https://github.com/amirmushichge/blender-cinematic-loops) - 用 Blender 编排首尾相接的镜头，再把同一段画面拆成几何、追踪和灯光等阶段，展示成片的制作过程。
- [brag](https://github.com/latent-spaces/brag) - 项目做完了？一条命令生成炫耀用的发布短片。

  ```bash
  npx skills add https://github.com/latent-spaces/brag --skill brag
  ```

- [cash-article-to-video](https://github.com/bmz404/Cash-Article-2-Video) - 把文章或 X 长帖做成带旁白的教程，先看 15 秒或 20 秒样片，再决定是否制作完整视频。
- [cinematic-blender-shots](https://github.com/Prithvi-Web/cinematic-city-blender) - 用代码在 Blender 里搭建城市和港口，按参考航拍画面还原运镜和日照。
- [cinematic-film](https://github.com/Moh4696/cinematic-skill) - 全靠代码做出的带旁白电影感短片，不用素材也不调视频模型。

  ```bash
  npx skills add Moh4696/cinematic-skill
  ```

- [city-shichen](https://github.com/yokel1121/city-shichen) - 用十二个镜头拍出一座城的昼夜，让当地景物轮流当表针。在成都，熊猫的竹子、火锅里的漏勺都能报时。
- [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) - 3D 世界里的 2D 角色动画短片，基于 three.js 和 Remotion。
- [claymation](https://github.com/fournarin/claymation) - 用 Three.js 捏出留有指印的黏土角色，每秒切换 12 个姿势，做出桌面定格动画的质感。

  ```bash
  npx skills add fournarin/claymation
  ```

- [code-animation-prompts](https://github.com/XiaoyeCodes/code-animation-prompts) - 341 种代码动画风格，带参考静帧和离线挑选器。

  ```bash
  npx skills add https://github.com/xiaoyecodes/code-animation-prompts --skill code-animation-prompts
  ```

- [digital-human-koubo-comfyui](https://github.com/walkskysu/digital-human-koubo-comfyui) - 一张照片生成数字人口播视频，全流程跑在本地 ComfyUI 上：克隆声音、对口型，外加五种剪辑风格。
- [explainer-video](https://github.com/kaomei/explainer-video) - 复刻 100 多个爆款 YouTube 科普频道的视觉风格，产出带旁白的 3D 与动态图形视频。
- [fun-isometric](https://github.com/kelvinkn17/skills/tree/main/skills/fun-isometric) - 把文字描述做成等距动画贴纸，支持关键帧动画和循环视频导出。

  ```bash
  npx skills add https://github.com/kelvinkn17/skills --skill fun-isometric
  ```

- [gif-factory](https://github.com/WoYun520/gif-factory) - 用照片或文字做动态表情包，让宠物挥爪、黏土吉祥物鞠躬，也能做像素风动画。
- [guizang-audio-drama-skill](https://github.com/op7418/guizang-audio-drama-skill) - 把 AI 生成的多人广播剧做成带插画的 1080p 视频，画面里还把每句话的提示词演给你看；只出静态图，运动和特效都由代码完成，不调视频模型。

  ```bash
  npx skills add https://github.com/op7418/guizang-audio-drama-skill --skill guizang-audio-drama-skill
  ```

- [huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) - 35 种艺术风格，用代码让画动起来。

  ```bash
  npx skills add https://github.com/alchaincyf/huashu-art-motion --skill huashu-art-motion
  ```

- [ink-in-motion](https://github.com/andyhuo520/ink-in-motion) - 为中国传统工艺微距短片设计分镜，让水墨小动物跃上青花瓷盘，再化成一针一线的丝绣。
- [ink-story-shorts](https://github.com/Sac-Y/ink-story-shorts) - 为粗墨线、平涂色块的冷面卡通写提示词，从角色定妆图一路做到每个镜头的首尾帧。

  ```bash
  npx skills add Sac-Y/ink-story-shorts
  ```

- [line-art-animation](https://github.com/JDhruv14/line-art-animation) - 纸上钢笔线稿里的小人会走路、骑车、有反应，全程 SVG 实时绘制，场景还能从白天过到夜晚。
- [make-the-film](https://github.com/JamesDimachkie/make-the-film) - 57 行的短片 skill：渲染器自己写，音频和画面跑同一个时钟，不用视频框架也不套模板。

  ```bash
  npx skills add JamesDimachkie/make-the-film
  ```

- [mini-game-video](https://github.com/springwall/mini-game-video-skill) - 在浏览器里实际游玩并录屏，把玩法、精彩瞬间和结算画面剪成带解说和配乐的预告片。
- [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) - 给动态图形做"颜值优化"：把字重、缓动和节奏逐项量成具体数值，再重新吸附，直到看起来像人做的。
- [paper-explainer](https://github.com/kamal20122012/paper-explainer) - 把 arXiv 论文或 PDF 做成带旁白的讲解动画，修改某个镜头时只需重渲染受影响的片段。

  ```bash
  claude plugin marketplace add kamal20122012/paper-explainer
  claude plugin install paper-explainer@paper-explainer
  ```

- [physika](https://github.com/voyager-so/physika) - 在 Blender 里让模型从撞击点碎裂，烘焙碎块的运动轨迹，再配上碎屑和烟尘。

  ```bash
  npx skills add voyager-so/physika
  ```

- [qm-video-baomo](https://github.com/hiwise/qm-video-baimo) - 从视频里捕捉舞者的动作，在 Blender 里让白色黏土小人跟着跳。
- [remotion-superpowers](https://github.com/DojoCodingLabs/remotion-superpowers) - 15 个 skill 把 Remotion 变成完整的视频工作室：配音、配乐、素材库、字幕、转场，还有一轮 AI 审片。

  ```bash
  npx skills add DojoCodingLabs/remotion-superpowers
  ```

- [remotion-video](https://github.com/TechNomadCode/AI-Product-Development-Toolkit/tree/main/agent-skills/remotion-video) - 用产品文案和品牌素材设计分镜，确认后用代码生成动画与音效，导出 MP4 短片。
- [shouzhuo-cursor](https://github.com/Shouzhuo03/Shouzhuo-Cursor-Skill) - 给演示动画里的鼠标指针加上弧线移动、点击回弹和拖拽惯性。
- [stickman-video-director](https://github.com/kaomei/stickman-video-director) - 把一份脚本做成火柴人动画视频，带配音、字幕和音效，20 多种风格可选。
- [threejs-cinematic-scenes](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) - 给一张参考图，还你一个实时渲染的 three.js 场景，拍得像电影：镜头后处理链、体积光、跟着音乐剪的镜头，仓库里还放了两支成片的完整源码。
- [true-story-video](https://github.com/EH-bitcoin/true-story-video) - 把一手史料做成纪录短片，附一个完整示例，引用来源全程保留。

  ```bash
  npx skills add EH-bitcoin/true-story-video --skill true-story-video
  ```

- [vibe-creating-skill](https://github.com/Alisa0808/vibe-creating-skill) - 把粗糙点子改写成可直接用的文生视频提示词。
- [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) - 基于 Remotion 镜头配方的电影感可编辑产品宣传片。

  ```bash
  npx skills add https://github.com/vincentwei1021/video-shotcraft --skill video-shotcraft
  ```

- [video-spec-builder](https://github.com/feicaiclub/video-spec-builder) - 把"我想做个视频"逼成精确到秒的分镜脚本。

  ```bash
  npx skills add https://github.com/feicaiclub/video-spec-builder --skill video-spec-builder
  ```

- [viral-hook-launch](https://github.com/atharvamhaske/viral-hook-launch) - 输入网址就能生成 7 秒发布短片，标志固定在画面中央，四周快速切换 30 个场景。

  ```bash
  npx skills add atharvamhaske/viral-hook-launch
  ```

- [whatif-flat](https://github.com/APROChanel/whatif-flat) - 把一个「如果……会怎样」的问题拍成可编辑的竖屏动画，用关节木偶演出，支持泰语和英语字幕。

  ```bash
  claude plugin marketplace add APROChanel/whatif-flat
  claude plugin install whatif@aprochanel
  ```

- [wish-motion](https://github.com/wish-motion/skills) - 三个 skill 把代码动画、Blender 3D 和 CC0 真乐器录音串成一条成片流水线。

  ```bash
  npx skills add wish-motion/skills
  ```

- [wrap-anything](https://github.com/Butter-Creatives/wrap-anything) - 把你自己的数据做成竖屏动画年度总结，Spotify Wrapped 那个味道。

  ```bash
  npx skills add Butter-Creatives/wrap-anything
  ```


## 声音与音乐

- [audio-to-band-score](https://github.com/kiri603/To-Sheet-Music-Skill) - 把歌曲录音改编成双吉他、贝斯、键盘和鼓的排练总谱，导出 PDF、MIDI 和可编辑的 MuseScore 文件。
- [audiogen](https://github.com/zeveck/audiogen) - 一个 skill 搞定游戏音频：配乐、音效和角色配音，经由 ElevenLabs 生成。

  ```bash
  claude plugin install audiogen --marketplace zeveck/audiogen
  ```

- [building-era-authentic-game-audio](https://github.com/abagames/agentic-gamedev-skills/tree/HEAD/.agents/skills/building-era-authentic-game-audio) - 按游戏事件编排复古街机配乐与音效，在有限声部中协调循环音乐、提示音和短乐句。

  ```bash
  npx skills add https://github.com/abagames/agentic-gamedev-skills --skill building-era-authentic-game-audio
  ```

- [dancing-notes](https://github.com/SyanChen7/dancing-notes) - 发光小球沿着真实符头一路跳过去，在纸面上拖出光痕，做成 3D 曲谱动画。
- [game-soundtrack](https://github.com/Vocaler-AI/music-skills/tree/main/skills/game-soundtrack) - 按游戏区域设计配乐，规划可循环的主题、探索与战斗时叠加的声部，并为每段配乐写生成提示词。

  ```bash
  npx skills add Vocaler-AI/music-skills --skill game-soundtrack
  ```

- [la-sfx-skill](https://github.com/latentastronaut/la-sfx-skill) - 用代码写音效：打击、riser、whoosh、UI 音、雨声和雷声，精确对帧，只依赖 numpy 和 scipy。

  ```bash
  claude plugin install sfx --marketplace latentastronaut/la-sfx-skill
  ```

- [lumina-sfx](https://github.com/LuminaBench/lumina-sfx) - 一间离线音效工作室：从 2,882 个可编辑音效里调出一次按键声，或叠出一场海岸风暴，导出 WAV 给游戏、应用和视频用。

  ```bash
  npx skills add LuminaBench/lumina-sfx -g
  ```

- [music-composition-skills](https://github.com/jtydhr88/music-composition-skills) - 29 个作曲编曲 skill，来自 50 本书和 62 首实测编曲：先把需求写成编曲规格单，再编译成 Suno、YuE2 或制谱软件的输入。
- [music-skill](https://github.com/owoevan-dev/music-skill) - 不调音频模型，每个音符都自己写，再用采样音源和合成器演奏、混音、母带，连 MIDI、分轨和工程文件一起给你。

  ```bash
  npx skills add owoevan-dev/music-skill
  ```

- [music-theory-skill](https://github.com/jamcgrath/music-theory-skill) - 带真实乐理依据的爵士风电子乐作曲。
- [pdf2midi](https://github.com/Essoz/pdf2midi) - 给合唱排练用：把 PDF 乐谱识别成可编辑乐谱，逐小节对着原谱精校，再导出 MIDI、总谱和各声部练习音频。
- [plinkfx](https://github.com/maximilianfeix/plinkfx) - 用代码做游戏音效：300 个 CC0 音效、2.9 kB 的 Web Audio 播放器，外加导出 WAV/OGG 的命令行工具。

  ```bash
  npx skills add maximilianfeix/plinkfx
  ```

- [ReelCue](https://github.com/bmz404/ReelCue) - 给它一个你喜欢配乐的视频，再给它你自己的片子，它会重新作曲、把音效卡在关键动作上，同时不动原来的对白。
- [resolui-motion-sound](https://github.com/Aymendjmax/Resol-ui-motion-sound-skill) - 分析静音界面演示里的动作，合成点击声和滑动声，逐帧对齐画面。
- [sfx-skill](https://github.com/owoevan-dev/sfx-skill) - 把原创音效做成可编辑的合成层加 CC0 实录素材，再批量出变体、统一电平，按游戏引擎的要求导出。

  ```bash
  npx skills add owoevan-dev/sfx-skill
  ```

- [shouzhuo-sfx](https://github.com/Shouzhuo03/Shouzhuo-SFX-skill) - 读动画代码找出关键动作，顺着时间轴把对应的音效配上去。
- [video-score-composer](https://github.com/SJLH2004/video-score-composer) - 先读出画面在哪动，围着这些帧搭节拍网格，再用振荡器合成原创配乐，让每个剪辑点都落在一个音乐动作上。
- [voice-book](https://github.com/tr1ckyf0x/voice-book) - 把电子书做成 M4B 有声书，按角色分配音色，在自己的 GPU 机器上跑（俄语）。
- [xsxb-band](https://github.com/sparklecatta-lang/XSXB-Band) - 小宝乐队：agent 写出每个音都能改的乐谱，本地工作室用真人录音的乐器演奏出来，导出 WAV、MIDI 和分轨。

## 游戏素材

- [3d-inflate](https://github.com/PHUMWIWAT/3d-inflate) - 把一张平面 PNG 在 Blender 里「吹」成可直接入游戏的低多边形道具，带 PBR 材质、动画和粒子特效。

  ```bash
  npx skills add PHUMWIWAT/3d-inflate
  ```

- [anime-character-in-code](https://github.com/andrewtdiz/anime-pilot) - 按原画比例用代码搭建 3D 动漫角色，细到发束的走向和走路时衣摆的晃动。
- [anime-character-studio](https://github.com/ycwdjb599-hub/anime-character-studio) - 根据原画或转面视频制作带骨骼绑定的 Blender 角色，从多个角度对照原稿检查脸型。
- [Anyone3D](https://github.com/CharlieDreemur/Anyone3D) - 从一张肖像和三张表情参考图制作可编辑的 Blender 头部模型，用形态键调出微笑和张嘴动作。
- [aseprite-automation](https://github.com/aigengame/aseprite-automation) - 让 agent 操作 Aseprite 来创建、修改、校验和导出像素画与精灵动画。

  ```bash
  npx skills add aigengame/aseprite-automation --skill spa
  ```

- [blender-agent-skills](https://github.com/digitalkeed/blender-agent-skills) - 八个模块化 Blender skill：建模、材质、灯光、构图和渲染，附本地安装脚本。
- [blender-anything](https://github.com/TiElixir/blender-anything) - 用手机视频在 Blender 里重建场景，给出一块地砖的边长就能定比例，还会标明哪些尺寸是猜的。
- [blender-LPM-skill](https://github.com/ozanzeng/blender-LPM-skill) - 在 Blender 里做平涂低多边形模型。

  ```bash
  npx skills add https://github.com/ozanzeng/blender-lpm-skill --skill blender-lpm-skill
  ```

- [blender-skills](https://github.com/EL4CTEO/blender-skills) - 28 个经过测试的 Blender skill，覆盖动画、角色绑定、服装、场景套件、导出管线和素材质检。

- [blueprint](https://github.com/Nyxera0x/blueprint) - 一张手绘草图或售楼书户型图，变成用 Blender 代码一件件写出来的房子，再拍一段它在原图上自己盖起来的片子。

  ```bash
  npx skills add Nyxera0x/blueprint -g -a claude-code
  ```

- [bob](https://github.com/Bndrwe/bob) - 用短脚本搭建三维道具，核对尺寸后导出可在 Blender 或 Three.js 中使用的 GLB 模型。
- [character-3d](https://github.com/CheshireMew/character-3d) - 把角色立绘做成可编辑的 Blender 模型，还能按部件整理拆解图和装配说明，生成带索引的 PDF 手册。

  ```bash
  npx skills add CheshireMew/character-3d
  ```

- [character-rig-craft](https://github.com/YILING0013/character-rig-craft) - 给三维角色绑定骨骼，再用 Blender 摆出测试姿势，找出手肘夹皱、膝盖塌陷等问题。
- [cxp-character-forge](https://github.com/CXP-2024/cxp-character-forge) - 一张插画生成可用于 MMD 的 3D 角色。
- [effekseer-vfx-skill](https://github.com/kanaworksai-hue/effekseer-vfx-skill) - 用程序化方式做 Effekseer 实时游戏特效，另附一个专门做特效评审的 skill。

  ```bash
  npx skills add kanaworksai-hue/effekseer-vfx-skill
  ```

- [face-3d](https://github.com/f/face-3d-skill) - 用几段手机视频还原 3D 头部模型，在浏览器里转动查看，用滑块微调五官和表情。
- [live2d-from-image](https://github.com/shino369/live2d-from-image) - 一张插画做成 Live2D 形象：用 PSD2Live 登记图层，再做绑定和物理。
- [live2d-halfbody-skill](https://github.com/bellisji233/live2d-halfbody-skill) - 一张插画生成 VTube Studio 可用的半身 Live2D 形象。
- [maneki-vfx](https://github.com/francosae/maneki-vfx) - 给 Godot 4 做游戏特效：写成 JSON 再编译成 GLSL，你描述一个效果，agent 就把它搭出来，附 63 个示例、12 种风格。

  ```bash
  npx skills add francosae/maneki-vfx
  ```

- [mannequin-master](https://github.com/DASungta/mannequin-master) - 把电影和视频片段做成红白模绿幕动作母版，给动画当参考。
- [nb3-pixel-character-craft](https://github.com/cayden970207/nb3-pixel-character-craft) - 用 Nano Banana 3 把角色改造到 CC0 八向白模上，再自动拼成可直接导入引擎的精灵图。
- [nb3-pixel-scene-craft](https://github.com/cayden970207/nb3-pixel-scene-craft) - 用 Nano Banana 3 把二维布局图或三维灰模做成等距像素地图，再检查街区拼接处的接缝。

  ```bash
  npx skills add cayden970207/nb3-pixel-scene-craft
  ```

- [nvidia-simready-3d](https://github.com/typeu910722-gife/nvidia-simready-3d) - 用中文在 NVIDIA SimReady 素材库里找道具，自动减面、合并贴图，导出游戏可用的 glTF 模型。
- [OpenVibeModel](https://github.com/Somiona/OpenVibeModel) - 七个 Blender 技能，用四边面给角色建模、分层制作服装，再检查关节弯曲时有没有穿模。

  ```bash
  npx skills add Somiona/OpenVibeModel
  ```

- [origami-3dfolder-ai](https://github.com/lejrimostfa/Origami-3Dfolder-ai) - 用 AI 为纸模展开图上色，再在 Blender 中折成带折叠动画的低多边形 GLB 素材。
- [paper-vinyl](https://github.com/Rain-dust/paper-vinyl) - 用纯 Three.js 把旋转唱片做成一个微缩世界：唱针落下，盘面上的地形、建筑和道具随第一圈转动依次展开。
- [pixelfx](https://github.com/patch-gg/pixelfx) - 用代码创作和改编像素特效，再导出游戏引擎可用的精灵图集。

  ```bash
  npx skills add https://github.com/patch-gg/pixelfx --skill pixelfx
  ```

- [pixelsmith](https://github.com/lightvu25/pixelsmith) - 把像素画锁在固定色板上，只改动起来的那几个像素，动画帧不会每次重画就走形。
- [polywright](https://github.com/m4bwav/polywright) - 七个 3D skill 替你挑最省的建模路线：公开地图数据、摄影测量、图生 3D 到无界面 Blender，最后逐项核对数据。
- [ponlai](https://github.com/HuberyLL/ponlai) - 浏览器里的基于物理渲染管线，跑在 three.js WebGPU 上，用来做电影感的游戏画面。

  ```bash
  claude plugin marketplace add HuberyLL/ponlai --sparse .claude-plugin plugins skills
  claude plugin install ponlai@ponlai
  ```

- [spine-hero-skill](https://github.com/enoch3712/spine-hero-skill) - 一张原画起步，在 Spine 风格骨骼上让 2D 游戏主角动起来，结果由脚本关卡逐项核验。

  ```bash
  claude plugin marketplace add enoch3712/spine-hero-skill
  claude plugin install spine-hero@spine-hero-skill --scope user
  ```

- [sprite-gen](https://github.com/aldegad/sprite-gen) - 干净的 2D 游戏精灵图和动画图集。

  ```bash
  npx skills add https://github.com/aldegad/sprite-gen --skill sprite-gen
  ```

- [sprite-stacking](https://github.com/danielwh2/sprite-stacking) - 把四张像素画视图切片叠成可旋转的伪 3D 游戏精灵。

  ```bash
  npx skills add https://github.com/danielwh2/sprite-stacking --skill sprite-stacking
  ```

- [spritecast](https://github.com/Sunghwan0112/spritecast) - 用 3D 姿态约束每帧，把一张角色插画变成八方向游戏精灵图。

  ```bash
  npx skills add https://github.com/sunghwan0112/spritecast --skill spritecast
  ```

- [unreal-vfx](https://github.com/DaxingVFX/UE-VFX-Skill) - 把手稿或参考视频做成虚幻引擎里可编辑的 Niagara 特效，配好材质和 Sequencer 镜头。
- [unrender](https://github.com/chingswy/unrender) - 把一张照片变成 Blender Python 代码再用 Cycles 渲染：网格、材质、灯光全是代码写出来的，不做三维重建也不导模型。
- [world360](https://github.com/rsael/world360) - 从一句描述或一张全景照片生成 VR 场景，配上六面天空盒、深度图和不同时段的光照。

  ```bash
  npx skills add rsael/world360
  ```


## 能玩的东西

- [3d-city](https://github.com/prabhat-gp/urbn3d) - 用开放地图数据搭出可在浏览器里探索的 3D 城市，看车流穿街、地铁进站和昼夜交替。

  ```bash
  npx skills add prabhat-gp/urbn3d
  ```

- [anime-game-builder](https://github.com/amirmushichge/anime-game-builder) - 围绕一段散步路线和一个谜团搭建可游玩的 3D 动漫街区，沿途试玩并调整光照、镜头与互动。
- [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) - 77 个游戏开发 skill，覆盖 Godot、Unity、Unreal、Phaser、Bevy 等。
- [chess-postmortem-skills](https://github.com/brumar/chess-postmortem-skills) - 将棋手的口述思路与棋谱逐步对齐，用 Stockfish 验证变化，再把整盘棋做成带旁白的复盘视频。
- [create-photo-flipbook-ui](https://github.com/HaichaoLihc/create-photo-flipbook-ui) - 用你的照片生成响应式 3D 翻页相册网站。

  ```bash
  npx skills add https://github.com/haichaolihc/create-photo-flipbook-ui --skill create-photo-flipbook-ui
  ```

- [dotta-experiments](https://github.com/aimrdy/dotta-experiments) - 制作能在浏览器里旋转、缩放的 3D 像素模型，连刀身转动时飘落的花瓣都能看清。
- [experience-engine-skill](https://github.com/Justin-sky/experience-engine-skill) - 把《体验引擎》提炼成游戏设计准则，让 agent 在做游戏时照着判断。

  ```bash
  npx skills add Justin-sky/experience-engine-skill -g --all
  ```

- [gamedev](https://github.com/Serion89/gamedev) - 打磨游戏的光照、动画和音效，用同一机位的前后截图对比画面，再测每帧多花了多少时间。
- [gamedev-craft](https://github.com/ndragun92/gamedev-craft) - 二十个游戏制作与试玩技能，能处理移动平台上的镜头抖动，也能调整敌人出招前的提示。
- [geo-sleuth](https://github.com/Oldcircle/geo-sleuth) - 根据地图几何、海拔天际线、卫星图和街景推断照片拍摄地点，并把推理的每一步摊开给你看。

  ```bash
  npx skills add Oldcircle/geo-sleuth
  ```

- [godogen](https://github.com/htdt/godogen) - 用 Godot 做游戏，从引擎使用指南到素材生成都包了。

  ```bash
  npx skills add htdt/godogen
  ```

- [guizang-game-skill](https://github.com/op7418/guizang-game-skill) - 从零做出一个能在浏览器里玩的 3D 动作游戏：自己接素材生成工具、自己截图核对，还附一个能直接开打的仙侠演示《雾锁山门》。
- [hd2d-world-builder](https://github.com/Return7-T/hd2d-world-builder) - 为 HD-2D 小镇或地牢画出几种布局，选定后搭成能走的 3D 白模，先试走再贴图。
- [novel-to-game](https://github.com/zenstory-ai/novel-to-game) - 通读一本小说，把它改成能玩的游戏：玩法与美术策划、代码构建，再做盲玩验收。

  ```bash
  npx skills add zenstory-ai/novel-to-game -g -y -a claude-code -s '*'
  ```

- [offline-game-revival](https://github.com/Cynthia-wlan9509/offline-game-revival) - 把已经停服的手游重建成完全离线的纪念版，另附一个夜班 skill，无人值守地接着干。
- [papercraft](https://github.com/xikhar/papercraft) - 制作像立体纸艺书一样展开的游戏和交互场景。

  ```bash
  npx skills add https://github.com/xikhar/papercraft --skill papercraft
  ```

- [pixel-path](https://github.com/jonwheatley/pixel-path) - 把真实路线变成可交互的像素风穿行页面，可用免费占位素材或付费 RetroDiffusion 美术素材。

  ```bash
  npx skills add https://github.com/jonwheatley/pixel-path --skill pixel-path
  ```

- [pixel-worlds](https://github.com/aimrdy/pixel-worlds) - 在浏览器里搭出一座漂浮的方块小世界，顶上是会动的风景，转一转还能发现侧面藏着的房间和洞穴。
- [playable-notes](https://github.com/MCTsai412/playable-notes) - 读完你的课件、笔记和往年卷，给这一门课单独发明一个复习游戏，每道题都标明出自哪一页。
- [rea-games](https://github.com/erkamyaman/rea-games) - 逆向一个游戏，用另一个引擎重做，再逐帧证明重做的版本玩起来一模一样，行为规格写成公开的 GAME.md 格式。

  ```bash
  claude plugin marketplace add erkamyaman/rea-games
  claude plugin install rea-games@rea-games
  ```

- [roblox-ai-skills](https://github.com/SyphoDev-yt/roblox-ai-skills) - 十八个做 Roblox 游戏的 skill：从选题和可行性评估，到地图、特效、UI 和上线发布。

  ```bash
  npx skills add SyphoDev-yt/roblox-ai-skills -g --skill "*" --agent claude-code -y
  ```

- [tabletop-dm](https://github.com/bradbushSFAI/tabletop-dm) - 主持可存档续玩的文字跑团，由 Python 脚本掷骰并记录生命值、法术位和物品。

  ```bash
  claude plugin marketplace add bradbushSFAI/tabletop-dm
  claude plugin install tabletop-dm@tabletop-dm
  ```

- [threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) - 10 个 skill 做能玩的 Three.js 浏览器游戏：玩法系统、3A 级画面与特效、UI、QA，还能生成 3D、图像和音频素材。

  ```bash
  npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a claude-code -g -y
  ```

- [universal-modder](https://github.com/rehan-remade/universal-modder) - 13 个 skill 给你手上的 PC 游戏做 mod：踩点、逆向、生成美术和音频、游戏内测试，最后出一支演示视频。

  ```bash
  npx skills add https://github.com/rehan-remade/universal-modder
  ```

- [webgpu-claude-skill](https://github.com/dgreenheck/webgpu-claude-skill) - 用 Three.js 做 WebGPU 应用。

## 桌面与终端小玩意

- [asciify-engine](https://github.com/ayangabryl/asciify-engine) - 给终端和网页用的 ASCII 引擎：40 个 GPU 绘制的界面组件、动态背景，图片、GIF、视频和 3D 都能转成字符。

  ```bash
  npx skills add ayangabryl/asciify-engine
  ```

- [busy-clawd](https://github.com/samyin999/busy-clawd) - 给 Claude Code 输入框上的小吉祥物做服装和动画，让它演出 Claude 正在做的事。

  ```bash
  claude plugin install busy-clawd --marketplace samyin999/busy-clawd
  ```

- [flow-live-wallpaper](https://github.com/10291124jcjc-dotcom/flow-live-wallpaper-skill) - 用 Google Flow 在固定镜头下让静态壁纸中的细节动起来，再用 FFmpeg 制成 1080p 或 4K 的无声循环壁纸。
- [givememod](https://github.com/timoncool/givememod) - 读完你的对话，现做一个合适的 Claude Code mod：计划进度条、文件面板、上下文仪表、危险命令拦截。

  ```bash
  claude plugin marketplace add timoncool/givememod
  claude plugin install givememod@givememod
  ```

- [live-panel-skill](https://github.com/ythx-101/live-panel-skill) - 一个 JSON 生成一直在跑的终端风动态图。

## 设计品味

- [awwwards](https://github.com/juliobsz/skills) - 一句话做出能拿奖级别的网站，另配一个评审 skill 给结果打分。

  ```bash
  npx skills add juliobsz/skills -g
  ```

- [design-interview](https://github.com/Zazai840/design-interview) - 像资深产品设计师那样问你一轮，然后写出一套只装着你的品味的设计系统。
- [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) - 有辨识度、可上线的前端界面，Anthropic 官方。

  ```bash
  npx skills add https://github.com/anthropics/skills --skill frontend-design
  ```

- [guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill) - 杂志风和瑞士风 HTML 幻灯片。

  ```bash
  npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill
  ```

- [guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) - 小红书轮播图和公众号封面组合。

  ```bash
  npx skills add https://github.com/op7418/guizang-social-card-skill --skill guizang-social-card-skill
  ```

- [hallmark](https://github.com/Nutlope/hallmark) - 一个拒绝看起来像 AI 做的设计 skill，自带五十套主题，还能按名字重做或审查。

  ```bash
  npx skills add nutlope/hallmark -g
  ```

- [huashu-design](https://github.com/alchaincyf/huashu-design) - 花叔设计：一句话拿回能交付的网页、App 原型、PPTX、动画、信息图。

  ```bash
  npx skills add https://github.com/alchaincyf/huashu-design --skill huashu-design
  ```

- [immersive-section](https://github.com/DanteboIz420/immersive-section-skill) - 根据参考图和初步构想搭建 3D 网页区块，滚动页面就能移动镜头或让物体动起来。

  ```bash
  npx skills add DanteboIz420/immersive-section-skill
  ```

- [impeccable](https://github.com/pbakaus/impeccable) - 给 agent 的设计词汇表：polish、bolder、critique、audit。

  ```bash
  npx skills add https://github.com/pbakaus/impeccable --skill impeccable
  ```

- [motionsites](https://github.com/Motionsites-AI/claude-skill) - 电影感、获奖级的落地页。
- [moveset-ui](https://github.com/finktheartist/moveset-ui) - 给常用控件加上像素游戏里的招式，删除按钮会发射光束轰掉整行，密码框会随密码强度从纸张变成钢板。

  ```bash
  npx skills add finktheartist/moveset-ui
  ```

- [qyin-liquid-glass](https://github.com/Qyin24/qyin-liquid-glass) - 给网页和安卓控件加上液态玻璃效果，拖动时高光跟着手指走，松手时控件弹回原位。
- [taste-skill](https://github.com/Leonxlnx/taste-skill) - 美术指导、参考图加浏览器自检，告别千篇一律的 AI 风。
- [theme-factory](https://github.com/anthropics/skills/tree/main/skills/theme-factory) - 给幻灯片、文档、网页套现成主题，Anthropic 官方。

  ```bash
  npx skills add https://github.com/anthropics/skills --skill theme-factory
  ```

- [ui-motion-skill](https://github.com/linyi-ui/ui-motion-skill) - 高级 UI 动效和微交互。
- [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) - UI/UX 设计智能，带风格、配色、字体搭配大库。
- [unslop](https://github.com/heydamir/unslop) - 把 vibecoded 的 AI 脸 UI 改成真正设计过的界面。

  ```bash
  npx skills add https://github.com/heydamir/unslop --skill unslop
  ```

- [unslop-anything](https://github.com/erkamyaman/unslop-anything) - 找出界面和文案里一眼 AI 的地方，逐处改掉，并给出每次运行的改动报告。

  ```bash
  npx skills add erkamyaman/unslop-anything
  ```

- [walk-in](https://github.com/Motionsites-AI/walk-in-skill) - 把店铺首页做成一段进店体验，滚动页面就能从街边穿过店门，一直走到柜台。

## 故事与写作

- [ai-science-studio](https://github.com/ESRHENG/ai-science-studio) - 把一个科学问题写成科普短剧，给关键台词标上出处，配好分镜时间轴，还能离线试读。
- [and-then-but](https://github.com/noahmorriz/and-then-but) - 找出只靠「然后」串起来的情节，改写大纲，让一次意外或一个决定的后果推动下一幕。

  ```bash
  npx skills add noahmorriz/and-then-but
  ```

- [khazix-skills](https://github.com/KKKKhazix/khazix-skills) - 数字生命卡兹克的 skill 合集，含 leader、洁癖、卡兹克文风等。
- [oh-story-claudecode](https://github.com/zenstory-ai/oh-story-claudecode) - AI 写网文全流程：扫榜选材、拆解爆款、大纲细纲、伏笔追踪、封面。
- [oil-write](https://github.com/oil-oil/oil-write) - 每次只问一两个问题，像采访一样追问细节，再把你的原话和实例组织成文章或教程。

  ```bash
  npx skills add oil-oil/oil-write
  ```

- [shuohao-skills](https://github.com/eternityspring/shuohao-skills) - 一条短剧制作流水线：拆角色、排大纲、出场景与道具设定、写剧本、切分镜。

## 占卜与仪式

- [astro-tarot-bazi-divination-skills](https://github.com/CharlotteShen/astro-tarot-bazi-divination-skills) - 六个占卜 skill，用脚本做确定性排盘：本命星盘、塔罗、八字、紫微斗数、宿曜、中西合参。
- [esoteric-tarot-3d](https://github.com/gloriaowowo/esoteric-tarot-3d) - 78 张伟特牌逐张看图标注，让 AI 先看牌面再解读，另附在线抽牌页和数据集。

  ```bash
  npx skills add gloriaowowo/esoteric-tarot-3d
  ```

- [horosa-skill](https://github.com/Horace-Maxwell/horosa-skill) - 一个 skill 背后 133 个玄学术数工具，带离线 runtime。

  ```bash
  claude plugin install horosa --marketplace Horace-Maxwell/horosa-skill
  ```

- [qintianjian](https://github.com/y16689540962-cloud/qintianjian) - 钦天监：九种中文术数共用一套零依赖排盘引擎，盘由脚本算、模型只负责翻译，每条判断都标出处等级。
- [tarot-astrology](https://github.com/lzzut/tarot-astrology) - 78 张牌由脚本真洗，星盘在本机手算、不出这台机器，每局留一个会话号，事后能复算出同一副牌。
- [tarot-skill](https://github.com/daman-ovo-0404/tarot-skill) - 塔罗占卜：78 张牌义、6 种牌阵、真随机抽牌。
- [zhifou-oracle-skills](https://github.com/moka992/zhifou-oracle-skills) - 铜钱六爻和韦特塔罗：本地代码定下卦象和牌面，还出一张可核对的凭据，模型只管解读。

## Skill 玩 Skill

- [cos-topconf-skill](https://github.com/OrrrGE/cos-topconf-skill) - 元 skill：读完某个方向的顶会论文，提炼成一个独立可安装的科研与写作 skill，每条结论都要机械回查原文。
- [darwin-skill](https://github.com/alchaincyf/darwin-skill) - 达尔文.skill：评估、改进、测试、保留或回滚，让 skill 自己进化。

  ```bash
  npx skills add https://github.com/alchaincyf/darwin-skill --skill darwin-skill
  ```

- [replica-skill](https://github.com/Jakeschincariol/replica-skill) - 逆向任意 app、重建，再修掉用户吐槽的问题。
- [self-learning-skills](https://github.com/Kulaxyz/self-learning-skills) - 从会话里识别来之不易的最佳路径，存成 skill。
- [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) - 编写、测试、调优新 skill，Anthropic 官方。

  ```bash
  npx skills add https://github.com/anthropics/skills --skill skill-creator
  ```

- [skill-distill](https://github.com/sybil-solutions/skill-distill) - 把一次顺利的 agent 会话提炼成 skill，让更小的开源模型也能照着把这件事重做一遍。
- [skillland](https://github.com/skillland-io/skills) - 三个用来造、查、修其他 skill 的 skill，校验器的每条规则都引用它依据的官方说明。

  ```bash
  npx skills add skillland-io/skills
  ```


## 相关列表

- [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) - 数千个可复用 agent skill，带 CLI 和 MCP。
- [awesome-agent-skills (libukai)](https://github.com/libukai/awesome-agent-skills) - Agent Skills 中文指南与精选。
- [awesome-agent-skills (VoltAgent)](https://github.com/VoltAgent/awesome-agent-skills) - 官方团队和社区的 agent skills。
- [awesome-claude-skills (ComposioHQ)](https://github.com/ComposioHQ/awesome-claude-skills) - Claude skills、资源和工具。
- [awesome-claude-skills (travisvn)](https://github.com/travisvn/awesome-claude-skills) - 偏 Claude Code 的 Claude skills。
- [awesome-design-skills](https://github.com/bergside/awesome-design-skills) - DESIGN.md 和 SKILL.md 设计系统。
- [awesome-skills](https://github.com/Sagargupta16/awesome-skills) - 经 CI 校验的 agent skill 列表，配一个每小时重建的可搜索站点。
- [LobeHub Skills Marketplace](https://lobehub.com/skills) - 可搜索的 agent skill 市场，带精选合集。

## 参与贡献

见 [contributing.md](contributing.md)。
