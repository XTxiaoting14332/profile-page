
export const profileConfig = {
  personal: {
    name: "N1ghtW1nd",
    chineseName: "XTxiaoting14332",
    avatar: "https://q.qlogo.cn/headimg_dl?dst_uin=2125714976&spec=640&img_type=png",
    avatarFallback: "👨‍💻",
    title: "Dart & Flutter / Full-Stack Developer",
    bio: "你写下的每一个bug, 都是人类反抗被人工智能统治的一颗子弹！",
    location: "China",
    timezone: "Asia/Shanghai",
    devices: "Google Pixel 7 • AMD Ryzen 7730U",
  },

  social: {
    github: "https://github.com/XTxiaoting14332",
    blog: "https://blog.n1ghtw1nd.com",
    email: "2125714976@qq.com",
  },

  // GitHub Config
  github: {
    username: "XTxiaoting14332",
    stats: {
      totalStars: 48,
      totalCommits: 1420,
      publicRepos: 32,
      followers: 26,
    }
  },

  // WakaTime 统计配置 (通过 Vercel Serverless /api/wakatime 实时拉取，未配置或获取失败时自动隐藏该板块)
  wakatime: {
    username: "XTxiaoting14332",
    profileUrl: "https://wakatime.com/@XTxiaoting14332",
  },

  // Tokens.ci AI Token 统计卡片 (未配置时自动隐藏该板块)
  tokens: {
    username: "XTxiaoting14332",
    profileUrl: "https://tokens.ci/u/XTxiaoting14332",
    embedUrl: "https://tokens.ci/api/embed/XTxiaoting14332/svg?graph=1&today=1&tokens=compact&cost=compact",
  },

  // 技术栈、系统与工具链
  techStack: [
    {
      category: "Languages & Frameworks",
      items: [
        { name: "Dart", icon: "dart" },
        { name: "Flutter", icon: "flutter" },
        { name: "Python", icon: "python" },
        { name: "Java", icon: "java" },
        { name: "Go", icon: "go" },
        { name: "Bash Shell", icon: "shell" },
      ]
    },
    {
      category: "Toolkits & IDEs",
      items: [
        { name: "Android Studio", icon: "androidstudio" },
        { name: "IntelliJ IDEA", icon: "intellij" },
        { name: "VS Code", icon: "vscode" },
        { name: "Zed Editor", icon: "zed" },
      ]
    },
    {
      category: "Systems & Devices",
      items: [
        { name: "Debian 13", icon: "debian" },
        { name: "Windows 11", icon: "windows" },
        { name: "Google Pixel 7", icon: "pixel" },
      ]
    }
  ],


  projectsConfig: {
    autoFetchGithub: true,

    // 【模式一】：在此处直接填入仓库完整路径 "owner/repo"（按填写的顺序在首页展示）：
    pinnedRepos: [
      "XTxiaoting14332/gemini-agent-mcp",
      "XTxiaoting14332/llmpdf",
      "XTxiaoting14332/WhiskerWind",
      "XTxiaoting14332/web-ai-proxy",
      "XTxiaoting14332/fake-ai-api",
      "XTxiaoting14332/profile-page"
    ],

    // 【模式二】：离线或关闭自动拉取时的自定义项目列表
    customProjects: [
      {
        title: "gemini-agent-mcp",
        description: "A remote MCP (Model Context Protocol) agent harness that lets Gemini Web or CLI clients inspect workspaces, read and edit files, track diffs, and execute shell commands on local machines behind NAT via a lightweight gateway and Go client binary.",
        tags: ["TypeScript", "⭐ 27"],
        repoUrl: "https://github.com/XTxiaoting14332/gemini-agent-mcp",
        demoUrl: "",
      },
      {
        title: "llmpdf",
        description: "Run a small Chinese chat model in a PDF file",
        tags: ["Python", "⭐ 7"],
        repoUrl: "https://github.com/XTxiaoting14332/llmpdf",
        demoUrl: "",
      },
      {
        title: "WhiskerWind",
        description: "基于自动化操作实现的 QQ 协议端",
        tags: ["Python", "⭐ 11"],
        repoUrl: "https://github.com/XTxiaoting14332/WhiskerWind",
        demoUrl: "",
      },
      {
        title: "web-ai-proxy",
        description: "基于浏览器插件自动填充方案的AI网页反代玩具",
        tags: ["Dart", "⭐ 25"],
        repoUrl: "https://github.com/XTxiaoting14332/web-ai-proxy",
        demoUrl: "",
      },
      {
        title: "fake-ai-api",
        description: "整蛊朋友的小玩具XD",
        tags: ["JavaScript", "⭐ 123"],
        repoUrl: "https://github.com/XTxiaoting14332/fake-ai-api",
        demoUrl: "",
      },
      {
        title: "profile-page",
        description: "便当盒布局的个人主页",
        tags: ["JavaScript", "⭐ 2"],
        repoUrl: "https://github.com/XTxiaoting14332/profile-page",
        demoUrl: "https://github.com/XTxiaoting14332/profile-page",
      }
    ]
  },

  // 个人博客配置 (blog.n1ghtw1nd.com)
  blog: {
    url: "https://blog.n1ghtw1nd.com",
    posts: [
      {
        title: "绕过25端口搭建自己的邮件服务器",
        date: "2025-12-15",
        link: "https://blog.n1ghtw1nd.com/20251215/email-server/",
        tag: "Server / Linux"
      },
      {
        title: "用http请求智谱清言api",
        date: "2024-03-30",
        link: "https://blog.n1ghtw1nd.com/20240330/%E7%94%A8http%E8%AF%B7%E6%B1%82%E6%99%BA%E8%B0%B1%E6%B8%85%E8%A8%80api/",
        tag: "AI / API"
      }
    ]
  },

  // 个人小游戏配置 (Mini Game，未配置时自动隐藏入口)
  game: {
    title: "喵刺客",
    link: "https://cat.n1ghtw1nd.com",
    icon: "https://cat.n1ghtw1nd.com/assets/cat_down.png",
    desc: "休闲动作小游戏 • 点击即玩"
  },

  // 友情链接 (Friend Links / Blogroll，未配置或为空时自动隐藏该板块)
  friends: [
    {
      title: "NoneBot WebUI",
      intro: "新一代NoneBot Web管理界面",
      link: "https://webui.nbgui.top/",
      avatar: "/img/nbwebui.png"
    },
    {
      title: "雪碧博客",
      intro: "一个菜鸟的博客",
      link: "https://blog.myxuebi.top/",
      avatar: "http://q2.qlogo.cn/headimg_dl?dst_uin=1651930562&spec=100"
    },
    {
      title: "MC_DALIU",
      intro: "一个懒人的博客",
      link: "https://mc-daliu.github.io",
      avatar: "http://q2.qlogo.cn/headimg_dl?dst_uin=2263157943&spec=100"
    },
    {
      title: "柒拾兆字节",
      intro: "柒拾兆字节的博客",
      link: "https://7omb2006.github.io",
      avatar: "http://q2.qlogo.cn/headimg_dl?dst_uin=3311482378&spec=100"
    },
    {
      title: "storm_1614",
      intro: "颂古风文也别惘，知路偏曲难为圆。",
      link: "https://storm1614.top",
      avatar: "https://storm1614.top/img/head.png"
    },
    {
      title: "The Drizzol Nook",
      intro: "一间藏在雨里的小屋",
      link: "https://drizzol.top/",
      avatar: "https://drizzol.top/assets/avatar-SeQ2F9sB.jpg"
    },
    {
      title: "墨安槿幻的幻想之境",
      intro: "欢迎光临我的幻想窝 ╰(*°▽°*)╯",
      link: "https://moanjinhuan.top/",
      avatar: "https://moanjinhuan.top/images/avatar.jpg"
    }
  ]
};
