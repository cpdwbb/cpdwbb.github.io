export const siteConfig = {
  zh: {
    meta: {
      locale: "zh-CN",
      siteTitle: "毕成煜 | AI x 工商管理",
      footer: "© 2026 毕成煜 · Built with React + Vite for GitHub Pages",
      avatarAlt: "毕成煜头像"
    },
    languageToggle: { zh: "中", en: "EN" },
    navItems: [
      { label: "首页", to: "/" },
      { label: "教育", to: "/education" },
      { label: "经历", to: "/experience" },
      { label: "项目", to: "/projects" },
      { label: "联系", to: "/contact" }
    ],
    home: {
      eyebrow: "AI x BUSINESS MANAGEMENT",
      primaryCta: "查看项目",
      secondaryCta: "查看经历",
      statusLabel: "Location",
      overview: {
        eyebrow: "Overview",
        title: "我希望您能更快理解我的能力结构",
        text: "我把教育、经历和项目拆成独立页面，方便您从业务理解、研究能力和 AI 应用三个维度快速判断我是否匹配岗位。",
        routes: [
          { to: "/education", eyebrow: "Education", title: "教育经历", text: "这里集中展示我的学术训练、课程结构和能力基础。", preview: "education" },
          { to: "/experience", eyebrow: "Experience", title: "实习与工作", text: "这里可以快速看到我在教育、金融和 HR 场景中的执行与协作能力。", preview: "experience" },
          { to: "/projects", eyebrow: "Projects", title: "项目经历", text: "这里重点呈现我如何把研究、产品思维和 AI 工具真正落到具体问题上。", preview: "projects" }
        ]
      },
      highlights: {
        eyebrow: "Highlights",
        title: "如果您先看结果，这里是几个关键数字",
        skillMatrixEyebrow: "Skill Matrix",
        skillMatrixTitle: "工商管理 + AI + 数据分析"
      }
    },
    pages: {
      education: { hero: { eyebrow: "Education", title: "教育经历", text: "我希望先从教育背景向您说明，我如何建立管理思维、研究方法和 AI 工具理解这三层基础。" }, capabilities: { eyebrow: "Academic Map", title: "当前知识结构分布" } },
      experience: { hero: { eyebrow: "Experience", title: "经历", text: "这一页想向您展示，我在不同业务环境中如何把分析、沟通和执行结合起来解决实际问题。" }, capabilities: { eyebrow: "Capability Board", title: "实践能力分布" }, internshipsTitle: { eyebrow: "Internships", title: "实习经历" }, workTitle: { eyebrow: "Career", title: "工作经历" } },
      projects: { hero: { eyebrow: "Projects", title: "项目经历", text: "这一页集中呈现我做项目时的思考方式，包括如何定义问题、推进方案，并把 AI 与业务需求连接起来。" }, labels: { challenge: "Challenge", approach: "Approach", outcome: "Outcome" } },
      contact: { hero: { eyebrow: "Contact", title: "联系我", text: "如果您正在寻找一位兼具业务理解、研究能力和 AI 应用意识的候选人，我很愿意进一步沟通。" }, panel: { eyebrow: "Reach Out", title: "我期待与您交流合适的岗位机会", text: "尤其是 AI 产品、管理研究、营销分析、数据驱动决策与内容原型设计相关方向。" } }
    }
  },
  en: {
    meta: {
      locale: "en",
      siteTitle: "Chengyu Bi | AI x Business Management",
      footer: "© 2026 Chengyu Bi · Built with React + Vite for GitHub Pages",
      avatarAlt: "Portrait of Chengyu Bi"
    },
    languageToggle: { zh: "中", en: "EN" },
    navItems: [
      { label: "Home", to: "/" },
      { label: "Education", to: "/education" },
      { label: "Experience", to: "/experience" },
      { label: "Projects", to: "/projects" },
      { label: "Contact", to: "/contact" }
    ],
    home: {
      eyebrow: "AI x BUSINESS MANAGEMENT",
      primaryCta: "View Projects",
      secondaryCta: "View Experience",
      statusLabel: "Location",
      overview: {
        eyebrow: "Overview",
        title: "I want to make my capability structure easy for you to assess",
        text: "I separated my education, experience, and projects into dedicated pages so you can evaluate my business understanding, research ability, and AI application mindset more efficiently.",
        routes: [
          { to: "/education", eyebrow: "Education", title: "Education", text: "This page explains the academic training and methodological foundation I bring into work.", preview: "education" },
          { to: "/experience", eyebrow: "Experience", title: "Internships & Work", text: "This page shows how I execute across edtech, finance, and HR-related settings.", preview: "experience" },
          { to: "/projects", eyebrow: "Projects", title: "Case Studies", text: "This page focuses on how I frame problems and turn AI and product thinking into concrete solutions.", preview: "projects" }
        ]
      },
      highlights: {
        eyebrow: "Highlights",
        title: "If you prefer to start with outcomes, here are a few signal metrics",
        skillMatrixEyebrow: "Skill Matrix",
        skillMatrixTitle: "Business Management + AI + Data Analysis"
      }
    },
    pages: {
      education: { hero: { eyebrow: "Education", title: "Education", text: "I would like to begin with my academic path, because it explains how I built a foundation in management thinking, research methods, and AI-aware problem solving." }, capabilities: { eyebrow: "Academic Map", title: "Current Knowledge Distribution" } },
      experience: { hero: { eyebrow: "Experience", title: "Internships and Work Experience", text: "On this page, I want to show how I work across different business settings by combining analysis, communication, and execution." }, capabilities: { eyebrow: "Capability Board", title: "Practice Capability Distribution" }, internshipsTitle: { eyebrow: "Internships", title: "Internships" }, workTitle: { eyebrow: "Career", title: "Work Experience" } },
      projects: { hero: { eyebrow: "Projects", title: "Projects", text: "This page shows how I define problems, structure solutions, and connect AI tools with real business and research needs." }, labels: { challenge: "Challenge", approach: "Approach", outcome: "Outcome" } },
      contact: { hero: { eyebrow: "Contact", title: "Contact", text: "If you are looking for a candidate who combines business understanding, research ability, and AI application awareness, I would be glad to continue the conversation." }, panel: { eyebrow: "Reach Out", title: "I would welcome the opportunity to speak with you", text: "Especially for roles related to AI products, management research, marketing analysis, data-driven decision-making, and prototype-oriented work." } }
    }
  }
};
