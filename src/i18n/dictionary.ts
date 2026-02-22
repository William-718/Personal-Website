export const dictionary = {
  zh: {
    nav: {
      intro: "简介",
      career: "经历",
      tools: "工具",
      prompts: "提示词",
      insights: "洞察",
      knowledge: "知识库",
      contact: "联系",
    },
    status: {
      prefix: "状态",
      building: "构建中",
      writing: "写作中",
      open: "开放交流",
    },
    hero: {
      title: "陈帆",
      subtitle: "我以 AI-native 思维构建增长系统，在不确定环境中设计可复制的执行框架，让策略直接转化为可量化结果。",
      description: "我是一名 AI-native 的增长产品经理，专注于用户增长、转化机制与系统化执行。在美团、阿里、京东与百度等平台，我通过结构化实验与策略设计，持续推动核心指标提升。我关注的不是单点优化，而是如何构建可复制的增长模型。在 AI 时代，真正的竞争力来自将智能嵌入业务流程，把抽象判断转化为可执行系统。",
      cta_tools: "查看工具",
      cta_knowledge: "查看知识库",
      cta_insights: "查看洞察",
    },
    career: {
      title: "职业经历",
      metrics_label: "核心指标",
    },
    tools: {
      title: "我搭建的AI工具",
      view_usage: "查看用法 →",
      empty: "工具库持续更新中 / AI tools launching soon",
    },
    prompts: {
      title: "我的提示词库",
      copy: "复制",
      copied: "已复制",
      usage: "用途",
    },
    insights: {
      title: "我的行业洞察",
      read_more: "阅读更多 →",
      hot: "热门",
      trending: "趋势",
      new: "最新",
    },
    knowledge: {
      title: "我的知识库",
      videos: "精选视频",
      products: "我喜欢的AI产品",
    },
    contact: {
      title: "联系我",
      email: "邮箱",
    },
    common: {
      back: "返回首页",
      loading: "加载中...",
    }
  },
  en: {
    nav: {
      intro: "INTRO",
      career: "CAREER",
      tools: "TOOLS",
      prompts: "PROMPTS",
      insights: "INSIGHTS",
      knowledge: "KNOWLEDGE",
      contact: "CONTACT",
    },
    status: {
      prefix: "Status",
      building: "Building",
      writing: "Writing",
      open: "Open to Connect",
    },
    hero: {
      title: "William Chen",
      subtitle: "I build growth systems with an AI-native mindset, designing executable frameworks that convert strategy into measurable impact.",
      description: "I am an AI-native growth product manager focused on acquisition systems, conversion mechanisms, and execution at scale. Across Meituan, Alibaba, JD, and Baidu, I have designed structured experiments that translated directly into measurable business impact. I focus on building repeatable growth models rather than isolated optimizations. In the AI era, competitive advantage comes from embedding intelligence into workflows and turning abstract judgment into executable systems.",
      cta_tools: "View Tools",
      cta_knowledge: "View Knowledge",
      cta_insights: "View Insights",
    },
    career: {
      title: "Career Path",
      metrics_label: "Key Metrics",
    },
    tools: {
      title: "Toolbox",
      view_usage: "View usage →",
      empty: "工具库持续更新中 / AI tools launching soon",
    },
    prompts: {
      title: "Prompt System",
      copy: "Copy",
      copied: "Copied",
      usage: "Usage",
    },
    insights: {
      title: "Insights",
      read_more: "Read more →",
      hot: "HOT",
      trending: "TRENDING",
      new: "NEW",
    },
    knowledge: {
      title: "Knowledge Stack",
      videos: "Featured Videos",
      products: "Products I Like",
    },
    contact: {
      title: "Contact",
      email: "Email",
    },
    common: {
      back: "Back to Home",
      loading: "Loading...",
    }
  }
};

export type Language = "zh" | "en";
export type Dictionary = typeof dictionary.zh;
