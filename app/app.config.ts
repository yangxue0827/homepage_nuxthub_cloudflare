export default defineAppConfig({
  site: {
    title: "Cloudflare",
    sidecard: {
      name: "Xue Yang",
      description: ["Assistant Professor", "Ph.D. Supervisor", "Shanghai Jiao Tong University"],
      labname: "VisionXLab",
      labsrc: "@RethinkLab",
      avatar: "/images/common/yangxue.jpg",
      experience: [
        {
          period: "2025.03-Now",
          title: "Assistant Professor",
          organization: "Shanghai Jiao Tong University",
          logo: "/images/logos/sjtu.png",
        },
        {
          period: "2026.08-Now",
          title: "Chief Scientist",
          organization: "COOWA",
          logo: "/images/logos/coowa.png",
        },
        {
          period: "2023.07-2025.02",
          title: "Researcher",
          organization: "OpenGVLab, Shanghai AI Laboratory",
          logo: "/images/logos/shanghai-ai-lab.png",
          logoWide: true,
        },
      ],
      education: [
        {
          period: "2019.09-2023.06",
          degree: "Ph.D. in CS",
          institution: "Shanghai Jiao Tong University",
          logo: "/images/logos/sjtu.png",
        },
        {
          period: "2016.09-2019.06",
          degree: "M.S. in SIP",
          institution: "University of Chinese Academy of Sciences",
          logo: "/images/logos/ucas.png",
        },
        {
          period: "2012.09-2016.06",
          degree: "B.S. in Automation",
          institution: "Central South University",
          logo: "/images/logos/csu.png",
        },
      ],
      links: [
        {
          title: "Email",
          icon: "logos:google-gmail",
          link: "mailto:yangxue-2019-sjtu@sjtu.edu.cn",
        },
        {
          title: "GitHub",
          icon: "fa6-brands:github",
          link: "https://github.com/yangxue0827",
        },
        {
          title: "Google Scholar",
          icon: "academicons:google-scholar",
          link: "https://scholar.google.com/citations?user=2xTlvV0AAAAJ",
        },
        {
          title: "HuggingFace",
          icon: "logos:hugging-face-icon",
          link: "https://huggingface.co/yangxue",
        },
        {
          title: "xiaohongshu",
          icon: "simple-icons:xiaohongshu", // arcticons:xiaohongshu-rednote
          link: "https://www.xiaohongshu.com/user/profile/5f8b151b000000000101e273"
        },
        {
          title: "Zhihu",
          icon: "fa6-brands:zhihu",
          link: "https://www.zhihu.com/people/yangxue0827",
        },
      ],
    },
    settings: {
      top_k_latest_pubs: 5, //topk for 首页latest pub，如果content/home/pubs.md中top_k指定了参数，则这里的优先级会变低。
      pub_select_start_year: 2018, //publication按照year筛选时候，起始年份是多少
      enable_index_news: true, //是否启用首页的latest news
      enable_index_pubs: true, //是否启用首页的latest pubs
      image_root: "https://images.yangxue.site/", //图像的base root，目前基本不需要改变
      scholar_id: "2xTlvV0AAAAJ",
    },
    nav: [
      //导航栏，每一个对应一个标题和地址
      {
        title: "Home",
        href: "/",
      },
      {
        title: "News",
        href: "/news",
      },
      {
        title: "Publications",
        href: "/publication",
      },
      {
        title: "Teams",
        href: "/team",
      },
      {
        title: "CV",
        href: "/cv",
      },
    ],
    //gs_data_url: "https://cdn.jsdelivr.net/gh/yangxue0827/yangxue0827.github.io@google-scholar-stats/",  //暂时没用了，删不删看后续
  },
  ui: {
    colors: {
      primary: "blue",
      secondary: "orange",
      tertiary: "amber",
    },
    icons: {
      close: "i-lucide-x",
      menu: "i-lucide-menu",
    },
    header: {},
    progress: {
      variants: {
        size: {
          xs: {
            status: "text-xs",
            steps: "text-xs",
          },
        },
      },
    },
  },
});
