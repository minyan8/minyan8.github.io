export const email = "ryanm.sde@gmail.com";
export const github = "https://github.com/minyan8";
export const scholar = "https://scholar.google.com/citations?user=8bSWUAgAAAAJ&hl=en";
export const linkedin = "https://www.linkedin.com/in/yan-m-081945248/";

export const jobs = [
  {
    company: "Alibaba Group",
    title: "Algorithm Engineer",
    date: "Feb 2026 – Present",
    description:
      "I build training datasets, fine-tune Qwen vision-language models, and run alignment experiments for e-commerce. My work helps agents use product photos, text, and catalog data to match listings and identify product attributes.",
    tags: ["Multimodal LLMs", "Post-training", "AI agents"],
  },
  {
    company: "Baidu",
    title: "Machine Learning Engineer",
    date: "Aug 2025 – Feb 2026",
    description:
      "I built text-to-video agents that write stories, plan shots, and compose scenes before generating video. I also fine-tuned and evaluated Qwen Image Edit for precise, visually consistent cover images.",
    tags: ["Video generation", "Image editing", "Model evaluation"],
  },
  {
    company: "Huawei Canada",
    title: "Research Intern",
    date: "May 2024 – Dec 2024",
    description: (
      <>
        At <a href="https://www.noahlab.com.hk/en" target="_blank" rel="noopener noreferrer">Noah’s Ark Lab</a> in Markham, Ontario, I captured and reconstructed real scenes using structure from motion and 3D Gaussian splatting. I created a dataset for 3D vision research and co-authored IMFine, published at CVPR 2025.
      </>
    ),
    tags: ["3D reconstruction", "Gaussian splatting", "Inpainting"],
  },
];

export const papers = [
  {
    title: "Towards Scale-Aware Low-Light Enhancement via Structure-Guided Transformer Design",
    venue: "CVPRW 2025",
    note: "NTIRE",
    authors: "Wei Dong*, Yan Min*, Han Zhou, Jun Chen",
    contribution: "* Co-first authors",
    summary: "SG-LLIE placed second in the NTIRE 2025 low-light image enhancement challenge. It uses structural cues to recover detail in dark images.",
    url: "https://arxiv.org/abs/2504.14075",
    code: github + "/imagine",
  },
  {
    title: "OmniPack: Unified Token Compression for Efficient Omni-modal Large Language Models",
    venue: "AAAI 2027",
    authors: "Wanshun Su, …, Yan Min, …, Liang Ding",
    summary: "On Qwen2.5-Omni-7B, OmniPack retained 98% of baseline performance using 16.7% of the original FLOPs, without additional training.",
    url: "https://arxiv.org/abs/2608.03812",
    code: "https://github.com/RowanSu/OmniPack",
  },
  {
    title: "CoScan: Multi-Scale Content-Adaptive Space-Filling Scans for Causal State-Space Image Restoration",
    venue: "NeurIPS 2026",
    authors: "Wei Dong*, Terry Ji*, Yan Min, Shahram Shirani, Jun Chen, Han Zhou",
    contribution: "* Equal contribution",
    summary: "CoScan learns the order in which a model reads an image, keeping neighboring regions together across resolutions.",
    url: "https://arxiv.org/abs/2611.23717",
    project: "https://github.com/dongw22/CoScan",
  },
  {
    title: "IMFine: 3D Inpainting via Geometry-guided Multi-view Refinement",
    venue: "CVPR 2025",
    authors: "Zhihao Shi, …, Yan Min, …, Xinxin Zuo",
    summary: "IMFine removes objects from 3D scenes and reconstructs the hidden surfaces so they look consistent from different viewpoints.",
    url: "https://arxiv.org/abs/2503.04501",
    code: "https://github.com/zhshi0816/IMFine",
    project: "https://xinxinzuo2353.github.io/imfine/",
  },
];

export const projects = [
  {
    name: "SG-LLIE",
    summary: "Training and evaluation code for our low-light enhancement model, including the structure-guided transformer and multi-scale network.",
    url: github + "/imagine",
  },
  {
    name: "RainHistoNet",
    summary: "A single-image restoration model that removes raindrops from daytime and nighttime photos using histogram attention.",
    url: github + "/RainHistoNet",
  },
];

export const skills = [
  ["Post-training", "Instruction tuning, SFT, DPO, GRPO, LoRA, reward modeling"],
  ["Agents", "Tool calling, retrieval-augmented generation, task planning"],
  ["Programming", "Python, C++, CUDA, SQL, Bash"],
  ["Languages", "English, Mandarin, French"],
];
