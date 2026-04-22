/**
 * 你只需要改这个 data 对象，就能完成 90% 的内容替换。
 * （我拿到你的简历/作品集后，也可以直接帮你把这里填好并润色）
 */
const data = {
  name: "黄馨怡",
  title: "AI内容运营 · 海外电商内容",
  badge: "2026届 · 内容策略 / 增长转化 / AI提效",
  description:
    "我叫黄馨怡，本科国际传播学、硕士就读于 UCL 民族志与纪录片方向。近期在字节跳动海外短剧方向做 AIGC 战略实习，参与 AI 真人短剧生产流程（分镜生成、剪辑、AI音乐等）与多工具协同测试，沉淀可复用的制作方法与 SOP。我的优势是把“内容创意”拆成可执行的选题/脚本/分镜/制作流程，并用数据复盘持续优化内容效果与转化，在快节奏、多方协作中把项目推进到交付。",
  resumeUrl: "./assets/hxinyi_cv.pdf",
  keywords: ["海外电商内容趋势", "内容策略与拆解", "AI工作流提效", "数据复盘与转化", "跨团队协作"],
  hobbies: ["影视作品", "动画", "文学", "游戏", "时尚", "美食"],

  aboutLead:
    "",
  highlights: [
    {
      title: "内容策划与创意拆解",
      desc: "关注海外内容趋势，能把“好内容”拆成可复用的要素：人设、情绪点、节奏、镜头语言与包装，并转成可执行的 Brief/脚本/分镜。",
      meta: "Creative · Strategy",
    },
    {
      title: "内容效果与转化",
      desc: "基于 CTR、互动率等数据复盘，反推选题与结构；有 0→1 账号与店铺转化经验，理解“内容→兴趣→购买”的路径优化。",
      meta: "Metrics · Conversion",
    },
    {
      title: "AI提效与项目推进",
      desc: "在高频产出环境中推进多项目并行：工具协同测试、流程优化、SOP沉淀；并能对接外部资源协同交付与质量把控。",
      meta: "AI Workflow · Delivery",
    },
  ],

  fitPoints: [
    {
      title: "国际电商内容策略：趋势洞察 → 创意拆解 → 选题规划",
      desc: "持续关注海外内容创作趋势，能分析并拆解内容创意要素，为内容生态与增长提供策略参考。",
      evidence: ["擅长热点捕捉与内容结构优化（选题/封面/节奏）", "纪录片训练：镜头语言、叙事节奏与受众理解"],
    },
    {
      title: "用户与转化：从内容出发提升购买意愿",
      desc: "从用户视角出发做内容：更好懂、更愿看、更愿点、更愿买；并用数据复盘持续迭代。",
      evidence: ["天猫奢品小红书：基于CTR/互动率复盘优化，粉丝6K→1.6W+", "小红书账号&店铺0→1：内容种草→私域→成交路径设计与转化优化"],
    },
    {
      title: "执行与协同：把创意落成可规模化产出",
      desc: "把创意变成可交付：脚本/分镜/剪辑/包装/质检；并能在跨团队协作中推进落地。",
      evidence: ["海外短剧：参与100+部短剧剧本产出，沉淀流程与标准", "供应商协同：对接交付/验收与质量判断筛选"],
    },
    {
      title: "AI能力：把前沿技术用到内容生产里",
      desc: "理解生成式内容工具的能力边界，关注一致性/稳定性/风格控制，并用于提升产能与质量。",
      evidence: ["熟悉 Gemini / Claude / Midjourney / Flow / 即梦 等工具在链路中的应用", "参与多工具协同测试、流程优化与SOP梳理"],
    },
  ],

  works: [
    {
      title: "TikTok短剧 · 都市复仇（SD2.0）",
      meta: "封面展示 · 外链播放",
      desc: "都市复仇题材的短剧实验作品（生成 + 后期剪辑）。",
      tags: ["Diffusion", "剪辑", "节奏控制"],
      poster: "./assets/aigc_revenge_sd20.jpg",
      href: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a",
    },
    {
      title: "TikTok短剧 · 都市复仇2（Veo3.1 文生）",
      meta: "封面展示 · 外链播放",
      desc: "对比不同模型的画面一致性与镜头连贯性，并做后期节奏与音画处理。",
      tags: ["Video Gen", "一致性", "后期"],
      poster: "./assets/aigc_revenge_veo31.jpg",
      href: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a",
    },
    {
      title: "TikTok短剧 · 西幻（SD2.0）",
      meta: "封面展示 · 外链播放",
      desc: "西幻题材的风格化实验：围绕光影、色彩与镜头节奏做一致性控制。",
      tags: ["西幻", "风格一致性", "光影色彩"],
      poster: "./assets/aigc_fantasy_sd20.jpg",
      href: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a",
    },
    {
      title: "游戏二创 · 真人版1",
      meta: "封面展示 · 外链播放",
      desc: "把二创的“爽点”拆成可复用的镜头与节奏模板。",
      tags: ["二创", "节奏", "模板化"],
      poster: "./assets/game_liveaction_1.jpg",
      href: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a",
    },
    {
      title: "游戏二创 · 真人版2",
      meta: "封面展示 · 外链播放",
      desc: "围绕用户观看体验做镜头选择与剪辑取舍。",
      tags: ["用户视角", "剪辑", "体验"],
      poster: "./assets/game_liveaction_2.jpg",
      href: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a",
    },
    {
      title: "vibe coding 小项目",
      meta: "个人实验",
      desc: "用AI快速搭建小工具/页面，验证想法并提升个人工作流效率。",
      tags: ["Vibe Coding", "原型", "效率"],
      poster: "./assets/vibe_coding.jpg",
      href: "./assets/vibe_coding.jpg",
    },
    {
      title: "已上线自制剧 · Feeding My Brother to Zombies",
      meta: "封面/上线",
      desc: "已上线自制剧封面素材。",
      tags: ["上线", "短剧", "包装"],
      poster: "./assets/zombies.png",
      href: "./assets/zombies.png",
    },
    {
      title: "已上线自制剧 · Unlimited US dollars",
      meta: "封面/上线",
      desc: "已上线自制剧封面素材。",
      tags: ["上线", "海外", "包装"],
      poster: "./assets/unlimited_usd.png",
      href: "./assets/unlimited_usd.png",
    },
  ],

  projects: [
    {
      name: "字节跳动｜海外短剧 AIGC 生产与流程优化",
      desc: "参与 AI 真人短剧生产全流程（分镜生成、剪辑、AI音乐等），在高频并行项目中做工具测试、流程优化与SOP梳理；支持多个自制账号在 20 天内实现百万涨粉的高传播表现。",
      tags: ["AIGC", "Workflow", "海外短剧"],
      links: [
        { label: "作品/素材（网盘）", url: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a" },
      ],
    },
    {
      name: "小红书｜留学内容账号 & 店铺 0→1",
      desc: "从0→1搭建留学相关内容账号（内容种草→私域→成交），围绕用户反馈与数据表现持续迭代内容策略与转化链路，理解基础商业化与订单流程。",
      tags: ["0→1", "转化", "增长"],
      links: [],
    },
    {
      name: "抖音｜账号运营 0→1（20w+粉丝）",
      desc: "独立负责选题策划、拍摄、剪辑与数据复盘，形成系统化内容生产流程；10+视频破百万播放，累计播放千万级，并参与商业合作投放理解转化路径。",
      tags: ["内容策略", "数据复盘", "商业化"],
      links: [],
    },
    {
      name: "天下网商｜天猫奢品小红书运营",
      desc: "基于 CTR、互动率等数据分析反推选题与内容结构；协作品牌与设计团队，把需求转成可执行 Brief 并优化封面构图与视觉呈现，项目周期内粉丝 6K→1.6W+。",
      tags: ["数据分析", "内容增长", "协作"],
      links: [],
    },
  ],

  experience: [
    {
      role: "字节跳动 · AIGC战略实习生",
      org: "海外短剧方向",
      time: "2026.01 – 2026.04",
      bullets: [
        "参与 AI 真人短剧生产全流程：分镜生成、视频剪辑、AI音乐生成等；支持项目实现 20 天内百万涨粉的传播表现。",
        "围绕创意生成、剧情搭建、剧本撰写、人物/场景设定累计参与产出 100+ 部短剧剧本，提升生产效率与稳定性。",
        "参与多工具协同测试、流程优化与标准化SOP梳理；并负责多家供应商对接交付/验收与质量筛选。",
      ],
    },
    {
      role: "天下网商 · 新媒体运营实习生",
      org: "品牌内容方向（天猫奢品小红书）",
      time: "2025.10 – 2025.12",
      bullets: ["基于用户数据（CTR、互动率）进行内容效果分析，反向优化选题与内容结构。", "参与活动运营与互动机制设计，账号粉丝 6K 增长至 1.6W+。", "对接品牌与设计团队，将需求转化为可执行Brief，提升协作效率并优化视觉呈现。"],
    },
    {
      role: "杭州电视台 · 实习编导",
      org: "生活频道栏目",
      time: "2023.05 – 2023.08",
      bullets: ["协助剧本撰写与制作、拍摄统筹与素材收集；使用 Edius / 剪映 / Premiere 进行后期剪辑，保证 7 期节目按期上线。"],
    },
  ],

  contact: {
    desc: "如果你觉得我适合 AIGC运营方向，欢迎联系我（也欢迎交流生成式影像）。",
    links: [
      { k: "Email", v: "rebeccahuang0227@gmail.com", url: "mailto:rebeccahuang0227@gmail.com" },
      { k: "电话", v: "+86 13588118865", url: "tel:+8613588118865" },
    ],
    more: [
      { k: "作品集（网盘）", v: "pan.baidu.com", url: "https://pan.baidu.com/s/1w49P-isw3t_6Tom4S10AEA?pwd=L87a" },
    ],
  },
};

// ---------------------------
// Rendering helpers
// ---------------------------
const $ = (sel) => document.querySelector(sel);
const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children) node.append(c);
  return node;
};

function setText(id, text) {
  const n = document.getElementById(id);
  if (n) n.textContent = text ?? "";
}

function render() {
  document.title = `${data.name} · 自我介绍`;

  setText("brandName", data.name);
  setText("footerName", data.name);
  setText("heroName", data.name);
  setText("heroSubtitle", data.title);
  setText("heroBadge", data.badge);
  setText("heroDesc", data.description);
  setText("aboutLead", data.aboutLead);
  setText("contactDesc", data.contact.desc);
  setText("year", new Date().getFullYear());

  const resumeBtn = $("#resumeBtn");
  if (resumeBtn) {
    resumeBtn.href = data.resumeUrl || "#";
    resumeBtn.style.display = data.resumeUrl && data.resumeUrl !== "#" ? "inline-flex" : "none";
  }

  // keywords chips
  const chips = $("#heroChips");
  chips.innerHTML = "";
  for (const k of data.keywords || []) chips.append(el("li", {}, [k]));

  // hobby chips
  const hobbyChips = $("#hobbyChips");
  if (hobbyChips) {
    hobbyChips.innerHTML = "";
    for (const k of data.hobbies || []) hobbyChips.append(el("li", {}, [k]));
  }

  // highlights
  const aboutCards = $("#aboutCards");
  aboutCards.innerHTML = "";
  for (const h of data.highlights || []) {
    aboutCards.append(
      el("div", { class: "card" }, [
        el("h3", {}, [h.title]),
        el("p", {}, [h.desc]),
        el("div", { class: "meta" }, [h.meta || ""]),
      ])
    );
  }

  // projects
  const grid = $("#projectGrid");
  grid.innerHTML = "";
  for (const p of data.projects || []) {
    const tags = el("div", { class: "project__tags" }, (p.tags || []).map((t) => el("span", { class: "tag" }, [t])));
    const links = el(
      "div",
      { class: "project__links" },
      (p.links || []).map((l) => el("a", { href: l.url, target: "_blank", rel: "noreferrer" }, [l.label]))
    );

    grid.append(
      el("article", { class: "project" }, [
        el("div", { class: "project__title" }, [el("h3", {}, [p.name]), el("span", { class: "muted", style: "font-family:var(--mono); font-size:12px" }, [p.year || ""]) ]),
        el("p", {}, [p.desc]),
        tags,
        links,
      ])
    );
  }

  // timeline
  const timeline = $("#timeline");
  timeline.innerHTML = "";
  for (const e of data.experience || []) {
    timeline.append(
      el("li", { class: "timeline__item" }, [
        el("div", { class: "timeline__top" }, [
          el("div", {}, [
            el("div", { class: "timeline__role" }, [e.role]),
            el("div", { class: "timeline__org" }, [e.org || ""]),
          ]),
          el("div", { class: "timeline__time" }, [e.time || ""]),
        ]),
        el("ul", { class: "timeline__bullets" }, (e.bullets || []).map((b) => el("li", {}, [b]))),
      ])
    );
  }

  // contact
  const contactLinks = $("#contactLinks");
  contactLinks.innerHTML = "";
  for (const item of data.contact.links || []) {
    contactLinks.append(el("a", { class: "pill", href: item.url || "#", target: "_blank", rel: "noreferrer" }, [
      el("span", { class: "pill__k" }, [item.k]),
      el("span", { class: "pill__v" }, [item.v]),
    ]));
  }

  const moreLinks = $("#moreLinks");
  moreLinks.innerHTML = "";
  for (const item of data.contact.more || []) {
    moreLinks.append(el("a", { class: "pill", href: item.url || "#", target: "_blank", rel: "noreferrer" }, [
      el("span", { class: "pill__k" }, [item.k]),
      el("span", { class: "pill__v" }, [item.v]),
    ]));
  }

  // fit points
  const fitGrid = $("#fitGrid");
  if (fitGrid) {
    fitGrid.innerHTML = "";
    for (const f of data.fitPoints || []) {
      fitGrid.append(
        el("article", { class: "fitCard" }, [
          el("h3", {}, [f.title]),
          el("p", {}, [f.desc]),
          el("ul", {}, (f.evidence || []).map((e) => el("li", {}, [e]))),
        ])
      );
    }
  }

  // works
  const worksGrid = $("#worksGrid");
  if (worksGrid) {
    worksGrid.innerHTML = "";
    for (const w of data.works || []) {
      const media = el("img", { src: w.poster || "", alt: w.title });

      const tags = el("div", { class: "work__tags" }, (w.tags || []).map((t) => el("span", { class: "tag" }, [t])));

      const links = el("div", { class: "work__links" }, []);
      if (w.href) {
        links.append(el("a", { href: w.href, target: "_blank", rel: "noreferrer" }, ["外链观看 ↗"]));
      }

      worksGrid.append(
        el("article", { class: "work" }, [
          el("div", { class: "work__media" }, [media]),
          el("div", { class: "work__body" }, [
            el("div", { class: "work__title" }, [
              el("h3", {}, [w.title]),
              el("span", { class: "work__meta" }, [w.meta || ""]),
            ]),
            el("p", { class: "work__desc" }, [w.desc || ""]),
            tags,
            links,
          ]),
        ])
      );
    }
  }

  // decorative hover gradient position
  document.querySelectorAll(".project").forEach((card) => {
    card.addEventListener("mousemove", (evt) => {
      const r = card.getBoundingClientRect();
      const x = ((evt.clientX - r.left) / r.width) * 100;
      const y = ((evt.clientY - r.top) / r.height) * 100;
      card.style.setProperty("--x", `${x}%`);
      card.style.setProperty("--y", `${y}%`);
    });
  });
}

// ---------------------------
// Theme
// ---------------------------
function initTheme() {
  const key = "intro-site-theme";
  const saved = localStorage.getItem(key);
  if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
  else document.documentElement.dataset.theme = "light";

  $("#themeToggle")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(key, next);
  });
}

initTheme();
render();
