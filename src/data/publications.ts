export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  /** Label to URL. The first link is also the title's. */
  links: Record<string, string>;
}

export const publications: Publication[] = [
  {
    title: "Humanize 2: Flows as Programs for Large-Scale Agentic Work",
    authors: ["Zijian Zhang", "Sihao Liu", "Changye Li", "Dongyun Zou", "Zhengyang Zhang", "Ruyi Xu", "Xingyang Li", "Song Bian", "Song Han", "Ligeng Zhu"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2612.47497",
      Code: "https://github.com/humanfia/humanize",
    },
  },
  {
    title: "Seele: Towards Efficient and Scalable Lean Formalization",
    authors: ["Zijian Zhang", "Changye Li", "Ziyang Qin", "Sihao Liu", "Song Han", "Ligeng Zhu"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2612.45759",
    },
  },
  {
    title: "Humanize: Judgement Engineering for Agentic Coding",
    authors: ["Sihao Liu", "Ligeng Zhu", "Zijian Zhang", "Dongyun Zou", "Zhengyang Zhang", "Changye Li", "Song Bian", "Song Han", "Tony Nowatzki"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2610.08900",
      Code: "https://github.com/humanfia/humanize",
    },
  },
  {
    title: "Humanize MLE Agents: Multi-Agent Session Alternation Beyond Single-Agent Limits",
    authors: ["Changye Li", "Zijian Zhang", "Muheng Li", "Yiduo Pang", "Tingjun Wu", "Menghan Li", "Yitong Liu", "Hongkai Guo", "Mengchi Chen", "Chenyu He", "Kaisheng Ma", "Wei Xu", "Song Han", "Sihao Liu", "Ligeng Zhu"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2610.13494",
    },
  },
  {
    title: "Humanize Olympiad Agents: A Multi-Session Workflow for Olympiad Problem Solving with Solve, Review, Wiki, Verify",
    authors: ["Zhengyang Zhang", "Jing Xiong", "Hongzhou Lin", "Jui-Hui Chung", "Zijian Zhang", "Song Han", "Sihao Liu", "Ligeng Zhu"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2610.13632",
    },
  },
  {
    title: "A Lean Formalization of the Hamilton–Perelman Proof of Thurston's Geometrization Conjecture",
    authors: ["Yuan Liao", "Ziyang Qin", "Jui-Hui Chung", "Ayush Khaitan", "Zhengyang Zhang", "Hongzhou Lin", "Zijian Zhang", "Ligeng Zhu", "Peng Lu", "Bennett Chow"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2610.13897",
    },
  },
  {
    title: "Parason: Revealing Subtask and Trial Parallelism in LLM Reasoning",
    authors: ["Zhengyang Zhang", "Zijian Zhang", "Jiaxuan Gao", "Shusheng Xu", "Yi Wu", "Song Han", "Ligeng Zhu"],
    venue: "arXiv 2026",
    links: {
      Paper: "https://arxiv.org/abs/2608.24658",
    },
  },
  {
    title: "Network-Centric Distributed Tracing with DeepFlow: Troubleshooting Your Microservices in Zero Code",
    authors: ["Junxian Shen", "Han Zhang", "Yang Xiang", "Xingang Shi", "Xinrui Li", "Yunxi Shen", "Zijian Zhang", "Yongxiang Wu", "Xia Yin", "Jilong Wang", "Mingwei Xu", "Yahui Li", "Jiping Yin", "Jianchang Song", "Zhuofeng Li", "Runjie Nie"],
    venue: "ACM SIGCOMM 2023",
    links: {
      Paper: "https://dl.acm.org/doi/10.1145/3603269.3604823",
    },
  },
];
