export type Language = "zh" | "en";
export type IconName = "bot" | "prompt" | "video" | "code" | "sparkles" | "play" | "book" | "trend";

// 网站的中英文资料统一放在此文件，后续替换内容时无需修改页面结构。

type Copy = {
  nav: {
    about: string;
    skills: string;
    work: string;
    journey: string;
    contact: string;
  };
  controls: {
    language: string;
    theme: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    status: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    description: string;
    primary: string;
    secondary: string;
    scroll: string;
    cardLabel: string;
    cardTitle: string;
    cardMeta: string;
  };
  ticker: string[];
  about: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    values: { number: string; title: string; body: string }[];
  };
  skills: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: {
      icon: IconName;
      number: string;
      title: string;
      subtitle: string;
      body: string;
      tags: string[];
    }[];
  };
  work: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    placeholderNote: string;
    items: {
      icon: IconName;
      number: string;
      mark: string;
      status: string;
      title: string;
      englishTitle: string;
      body: string;
      tags: string[];
      placeholder: string;
      resources?: {
        subject: string;
        title: string;
        meta: string;
        href: string;
      }[];
      accent: "coral" | "olive" | "ink" | "blue";
    }[];
  };
  journey: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    placeholderNote: string;
    items: { year: string; title: string; body: string; label: string }[];
  };
  stats: {
    eyebrow: string;
    title: string;
    items: { value: string; label: string; detail: string }[];
  };
  contact: {
    index: string;
    eyebrow: string;
    title: string;
    body: string;
    button: string;
    emailLabel: string;
    socialLabel: string;
  };
  footer: {
    note: string;
    backToTop: string;
  };
};

export const siteContent: Record<Language, Copy> = {
  zh: {
    nav: {
      about: "关于我",
      skills: "能力",
      work: "作品",
      journey: "经历",
      contact: "联系",
    },
    controls: {
      language: "切换为英文",
      theme: "切换深浅模式",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
    },
    hero: {
      status: "正在学习，也正在创造",
      eyebrow: "陈文轩 · 高中生 / 信息技术爱好者",
      titleBefore: "把好奇心，\n做成",
      titleAccent: "看得见的作品。",
      description:
        "我研究 ChatGPT，用 iPad 讲故事，也把复杂的知识整理成更容易理解的内容。这里是我的数字作品集，也是持续生长的学习记录。",
      primary: "查看作品",
      secondary: "联系我",
      scroll: "向下认识我",
      cardLabel: "CURRENT FOCUS / 2026",
      cardTitle: "AI × 创作 × 学习",
      cardMeta: "在工具与想法之间，找到自己的表达方式。",
    },
    ticker: ["AI 提示词", "ChatGPT 工作流", "iPad 剪辑", "X 爆款追踪", "知识分享", "IT 开发"],
    about: {
      index: "01",
      eyebrow: "ABOUT / 关于我",
      title: "不只使用技术，\n也在理解技术。",
      lead:
        "我是陈文轩，一名对信息技术保持强烈好奇的高中生。比起追逐每一个新工具，我更喜欢弄懂它，并把它变成真正有用的作品。",
      body:
        "我的兴趣交汇在三个地方：AI 提示词、iPad 视频剪辑和知识分享。我还在成长，所以这个网站不会假装一切都已完成——它记录的是思考、尝试，以及一步步变好的过程。",
      values: [
        { number: "01", title: "保持好奇", body: "先问为什么，再寻找答案。" },
        { number: "02", title: "动手创造", body: "让想法离开脑海，成为作品。" },
        { number: "03", title: "真诚分享", body: "把学会的东西讲给更多人听。" },
      ],
    },
    skills: {
      index: "02",
      eyebrow: "CAPABILITIES / 能力",
      title: "我正在搭建的\n创作工具箱。",
      intro:
        "能力不是一排进度条，而是解决问题的方法。下面四个方向，构成了我目前最常使用的工具组合。",
      items: [
        {
          icon: "bot",
          number: "01",
          title: "ChatGPT 应用",
          subtitle: "AI WORKFLOW",
          body: "把 AI 当作思考伙伴，用于资料整理、方案探索、内容打磨与学习辅助。",
          tags: ["任务拆解", "信息整理", "创意协作"],
        },
        {
          icon: "prompt",
          number: "02",
          title: "AI 提示词设计",
          subtitle: "PROMPT DESIGN",
          body: "用背景、角色、任务与约束，把模糊想法改写成清晰、可执行的指令。",
          tags: ["结构化表达", "迭代优化", "场景模板"],
        },
        {
          icon: "video",
          number: "03",
          title: "iPad 视频剪辑",
          subtitle: "MOBILE EDITING",
          body: "使用 LumaFusion 在 iPad 上完成素材整理、节奏剪辑、字幕与基础包装。",
          tags: ["LumaFusion", "叙事节奏", "移动创作"],
        },
        {
          icon: "code",
          number: "04",
          title: "IT 开发与分享",
          subtitle: "BUILD & SHARE",
          body: "持续探索网页、自动化与数字工具，并把学习过程整理成别人也能看懂的内容。",
          tags: ["Web 基础", "工具探索", "知识分享"],
        },
      ],
    },
    work: {
      index: "03",
      eyebrow: "SELECTED WORK / 作品",
      title: "把学习过程，\n变成可以分享的作品。",
      intro: "这四个系列代表我最想长期投入的内容方向。它们会随着我的学习持续更新。",
      placeholderNote:
        "四个作品栏目均已有可直接阅读的 PDF 内容，并会随着学习与创作持续更新。",
      items: [
        {
          icon: "sparkles",
          number: "01",
          mark: "PROMPT",
          status: "1 份指南 / 可直接阅读",
          title: "AI 提示词方法库",
          englishTitle: "Prompt Notes",
          body: "《AI 提示词的基本原理》已经上线。点击下面的条目，即可在新页面阅读或保存 PDF。",
          tags: ["ChatGPT", "提示词", "AI 入门"],
          placeholder: "已上传 1 份提示词指南",
          resources: [
            {
              subject: "基础原理",
              title: "AI 提示词的基本原理",
              meta: "9 页 · PDF · 约 767 KB",
              href: "/resources/ai-prompt-fundamentals.pdf",
            },
          ],
          accent: "coral",
        },
        {
          icon: "play",
          number: "02",
          mark: "EDIT",
          status: "1 份指南 / 可直接阅读",
          title: "LumaFusion 剪辑笔记",
          englishTitle: "Edit on iPad",
          body: "LumaFusion 使用指南已经上线。点击下面的条目，即可在新页面阅读或保存 PDF。",
          tags: ["iPad", "LumaFusion", "视频剪辑"],
          placeholder: "已上传 1 份剪辑指南",
          resources: [
            {
              subject: "剪辑指南",
              title: "LumaFusion 使用指南",
              meta: "14 页 · PDF · 约 2.4 MB",
              href: "/resources/lumafusion-user-guide.pdf",
            },
          ],
          accent: "olive",
        },
        {
          icon: "book",
          number: "03",
          mark: "LEARN",
          status: "3 份资料 / 可直接阅读",
          title: "高中学习资料库",
          englishTitle: "Study Pack",
          body: "历史、生物与英语学习资料已经上线。点击下面的条目，即可在新页面阅读或保存 PDF。",
          tags: ["历史", "生物", "英语"],
          placeholder: "已上传 3 份学习资料",
          resources: [
            {
              subject: "历史",
              title: "高考历史小论文高分训练全案",
              meta: "21 页 · PDF · 约 597 KB",
              href: "/resources/history-essay-training.pdf",
            },
            {
              subject: "生物",
              title: "高一遗传题解题的通用算法",
              meta: "9 页 · PDF · 约 663 KB",
              href: "/resources/genetics-problem-solving-guide.pdf",
            },
            {
              subject: "英语",
              title: "升高二低分段学生英语作文系统提分教学方案",
              meta: "18 页 · PDF · 约 743 KB",
              href: "/resources/english-writing-improvement-plan.pdf",
            },
          ],
          accent: "ink",
        },
        {
          icon: "trend",
          number: "04",
          mark: "TRACK",
          status: "1 篇文章 / 可直接阅读",
          title: "X 爆款文章追踪",
          englishTitle: "X Trend Watch",
          body: "首篇 X 爆款追踪文章已经上线。点击下面的条目，即可在新页面阅读或保存 PDF。",
          tags: ["X 平台", "热点追踪", "内容分析"],
          placeholder: "已上线 1 篇追踪文章",
          resources: [
            {
              subject: "爆款文章 01",
              title: "如何用 1 天时间彻底重塑你的人生",
              meta: "10 页 · PDF · 约 505 KB",
              href: "/resources/reinvent-your-life-in-one-day.pdf",
            },
          ],
          accent: "blue",
        },
      ],
    },
    journey: {
      index: "04",
      eyebrow: "JOURNEY / 学习路径",
      title: "成长不是直线，\n而是一连串主动选择。",
      intro: "这条时间线记录我从使用工具，到开始创造与分享的过程。",
      placeholderNote: "时间线中的 2024、2025 经历为示例内容，请按照你的真实经历修改。",
      items: [
        {
          year: "2024",
          title: "开始探索信息技术",
          body: "从实用工具与设备出发，逐渐对网页、网络和数字创作产生兴趣。",
          label: "示例 · 请替换",
        },
        {
          year: "2025",
          title: "把 AI 变成学习伙伴",
          body: "开始系统使用 ChatGPT，练习提示词写作，并尝试分享自己的使用方法。",
          label: "示例 · 请替换",
        },
        {
          year: "2026",
          title: "建立个人数字作品集",
          body: "围绕 AI、iPad 剪辑、高中学习和 X 内容观察，整理作品与经验，建立自己的表达方式。",
          label: "现在 / NOW",
        },
      ],
    },
    stats: {
      eyebrow: "IN NUMBERS / 小小数据",
      title: "仍在起点，但方向已经清晰。",
      items: [
        { value: "04", label: "核心内容方向", detail: "AI · 剪辑 · 学习 · X 趋势" },
        { value: "02", label: "网站语言", detail: "中文 / English" },
        { value: "∞", label: "持续好奇", detail: "Always learning" },
        { value: "01", label: "长期目标", detail: "把知识分享清楚" },
      ],
    },
    contact: {
      index: "05",
      eyebrow: "CONTACT / 联系我",
      title: "有想法？\n写封邮件给我。",
      body:
        "如果你也在研究 AI、iPad 创作或数字工具，欢迎和我交流。一次真诚的讨论，也许就是下一件作品的开始。",
      button: "发送邮件",
      emailLabel: "我的邮箱",
      socialLabel: "X 社交平台",
    },
    footer: {
      note: "由好奇心驱动，持续更新中。",
      backToTop: "回到顶部",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      work: "Work",
      journey: "Journey",
      contact: "Contact",
    },
    controls: {
      language: "Switch to Chinese",
      theme: "Toggle color theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      status: "Learning, making, and sharing",
      eyebrow: "WENXUAN CHEN · STUDENT / TECH ENTHUSIAST",
      titleBefore: "Turning curiosity\ninto",
      titleAccent: "something real.",
      description:
        "I explore ChatGPT, tell stories on iPad, and turn complex ideas into content that is easier to understand. This is both my portfolio and a growing record of what I learn.",
      primary: "Explore my work",
      secondary: "Let’s talk",
      scroll: "Scroll to meet me",
      cardLabel: "CURRENT FOCUS / 2026",
      cardTitle: "AI × Making × Learning",
      cardMeta: "Finding my own voice somewhere between tools and ideas.",
    },
    ticker: ["AI PROMPTING", "CHATGPT WORKFLOWS", "IPAD EDITING", "X TREND TRACKING", "KNOWLEDGE SHARING", "IT DEVELOPMENT"],
    about: {
      index: "01",
      eyebrow: "ABOUT / 关于我",
      title: "Not just using tech—\nunderstanding it.",
      lead:
        "I’m Wenxuan Chen, a high-school student with a deep curiosity for information technology. I would rather understand a new tool and turn it into useful work than simply chase what is new.",
      body:
        "My interests meet at three points: AI prompting, iPad video editing, and knowledge sharing. I am still growing, so this site does not pretend everything is finished—it documents the thinking, experiments, and steady progress along the way.",
      values: [
        { number: "01", title: "Stay curious", body: "Ask why first, then find the answer." },
        { number: "02", title: "Make things", body: "Move ideas out of my head and into the world." },
        { number: "03", title: "Share clearly", body: "Explain what I learn so others can use it." },
      ],
    },
    skills: {
      index: "02",
      eyebrow: "CAPABILITIES / 能力",
      title: "The creative toolkit\nI’m building.",
      intro:
        "Skills are not progress bars; they are ways to solve problems. These four areas form the toolkit I use most today.",
      items: [
        {
          icon: "bot",
          number: "01",
          title: "Working with ChatGPT",
          subtitle: "AI WORKFLOW",
          body: "Using AI as a thinking partner for research, planning, content refinement, and learning support.",
          tags: ["Task design", "Research", "Creative partner"],
        },
        {
          icon: "prompt",
          number: "02",
          title: "AI Prompt Design",
          subtitle: "PROMPT DESIGN",
          body: "Turning fuzzy ideas into clear instructions through context, role, task, and thoughtful constraints.",
          tags: ["Structure", "Iteration", "Templates"],
        },
        {
          icon: "video",
          number: "03",
          title: "iPad Video Editing",
          subtitle: "MOBILE EDITING",
          body: "Using LumaFusion to organize footage, shape pacing, add subtitles, and finish stories on iPad.",
          tags: ["LumaFusion", "Story rhythm", "Mobile making"],
        },
        {
          icon: "code",
          number: "04",
          title: "IT & Knowledge Sharing",
          subtitle: "BUILD & SHARE",
          body: "Exploring the web, automation, and digital tools, then explaining the learning process in plain language.",
          tags: ["Web basics", "Tool discovery", "Sharing"],
        },
      ],
    },
    work: {
      index: "03",
      eyebrow: "SELECTED WORK / 作品",
      title: "Turning the process\ninto something useful.",
      intro: "These four series represent the subjects I want to keep exploring and improving over time.",
      placeholderNote:
        "All four collections now include readable PDF content and will continue to grow as I learn and create.",
      items: [
        {
          icon: "sparkles",
          number: "01",
          mark: "PROMPT",
          status: "1 PDF GUIDE / READY TO READ",
          title: "AI Prompt Method Library",
          englishTitle: "Prompt Notes",
          body: "The fundamentals of AI prompting guide is now online. Open the item below to read or save the PDF.",
          tags: ["ChatGPT", "Prompting", "AI basics"],
          placeholder: "1 PROMPTING GUIDE AVAILABLE",
          resources: [
            {
              subject: "FUNDAMENTALS",
              title: "The Fundamentals of AI Prompting",
              meta: "9 pages · PDF · about 767 KB",
              href: "/resources/ai-prompt-fundamentals.pdf",
            },
          ],
          accent: "coral",
        },
        {
          icon: "play",
          number: "02",
          mark: "EDIT",
          status: "1 PDF GUIDE / READY TO READ",
          title: "LumaFusion Editing Notes",
          englishTitle: "Edit on iPad",
          body: "The LumaFusion user guide is now online. Open the item below to read or save the PDF.",
          tags: ["iPad", "LumaFusion", "Video editing"],
          placeholder: "1 EDITING GUIDE AVAILABLE",
          resources: [
            {
              subject: "EDITING GUIDE",
              title: "LumaFusion User Guide",
              meta: "14 pages · PDF · about 2.4 MB",
              href: "/resources/lumafusion-user-guide.pdf",
            },
          ],
          accent: "olive",
        },
        {
          icon: "book",
          number: "03",
          mark: "LEARN",
          status: "3 PDF GUIDES / READY TO READ",
          title: "High-School Study Library",
          englishTitle: "Study Pack",
          body: "History, biology, and English learning guides are now online. Open any item below to read or save the PDF.",
          tags: ["History", "Biology", "English"],
          placeholder: "3 STUDY GUIDES AVAILABLE",
          resources: [
            {
              subject: "HISTORY",
              title: "High-Score Training for History Mini-Essays",
              meta: "21 pages · PDF · about 597 KB",
              href: "/resources/history-essay-training.pdf",
            },
            {
              subject: "BIOLOGY",
              title: "A General Method for Genetics Problems",
              meta: "9 pages · PDF · about 663 KB",
              href: "/resources/genetics-problem-solving-guide.pdf",
            },
            {
              subject: "ENGLISH",
              title: "A Systematic Plan to Improve High-School English Writing",
              meta: "18 pages · PDF · about 743 KB",
              href: "/resources/english-writing-improvement-plan.pdf",
            },
          ],
          accent: "ink",
        },
        {
          icon: "trend",
          number: "04",
          mark: "TRACK",
          status: "1 ARTICLE / READY TO READ",
          title: "X Viral Post Tracker",
          englishTitle: "X Trend Watch",
          body: "The first tracked X article is now online. Open the item below to read or save the PDF.",
          tags: ["X platform", "Trend tracking", "Content analysis"],
          placeholder: "1 TRACKED ARTICLE AVAILABLE",
          resources: [
            {
              subject: "VIRAL ARTICLE 01",
              title: "How to Completely Reinvent Your Life in One Day",
              meta: "10 pages · PDF · about 505 KB",
              href: "/resources/reinvent-your-life-in-one-day.pdf",
            },
          ],
          accent: "blue",
        },
      ],
    },
    journey: {
      index: "04",
      eyebrow: "JOURNEY / 学习路径",
      title: "Growth is not a line.\nIt is a series of choices.",
      intro: "A path from using tools to creating and sharing with them.",
      placeholderNote: "The 2024 and 2025 entries are examples. Replace them with your real milestones.",
      items: [
        {
          year: "2024",
          title: "Exploring information technology",
          body: "Starting with practical tools and devices, then growing curious about the web, networks, and digital making.",
          label: "SAMPLE · REPLACE",
        },
        {
          year: "2025",
          title: "Making AI a learning partner",
          body: "Using ChatGPT more systematically, practicing prompt writing, and sharing what I discovered.",
          label: "SAMPLE · REPLACE",
        },
        {
          year: "2026",
          title: "Building a digital portfolio",
          body: "Organizing work around AI, iPad editing, high-school learning, and X content trends while developing my own voice.",
          label: "NOW / 现在",
        },
      ],
    },
    stats: {
      eyebrow: "IN NUMBERS / 小小数据",
      title: "Still at the beginning. Clear about the direction.",
      items: [
        { value: "04", label: "Content directions", detail: "AI · Editing · Learning · X trends" },
        { value: "02", label: "Site languages", detail: "中文 / English" },
        { value: "∞", label: "Curiosity", detail: "Always learning" },
        { value: "01", label: "Long-term goal", detail: "Share knowledge clearly" },
      ],
    },
    contact: {
      index: "05",
      eyebrow: "CONTACT / 联系我",
      title: "Have an idea?\nSend me a note.",
      body:
        "If you are also exploring AI, iPad creation, or digital tools, I would love to hear from you. One honest conversation might become the start of the next project.",
      button: "Send an email",
      emailLabel: "My email",
      socialLabel: "Follow me on X",
    },
    footer: {
      note: "Driven by curiosity. Always a work in progress.",
      backToTop: "Back to top",
    },
  },
};
