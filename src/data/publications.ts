export interface Publication {
  title: string;
  authors: string;
  venue: string;
  short: string; // e.g. "NeurIPS 2026"
  year: number;
  note?: string; // e.g. "Oral"
  name?: string; // method name, e.g. "CoFiMA"
  arxiv?: string;
  paper?: string;
  code?: string;
  project?: string;
  image: string; // card thumbnail figure in /public (800×500)
  fullImage?: string; // optional full-resolution figure for the lightbox
  tldr: string; // one sentence
  abstract: string;
  bibtex: string; // copied by the BibTeX button on paper cards
  selected?: boolean;
}

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Correct, but All the Same: Reward-Tuned Image Models Lose Variety They Don’t Have to Lose',
    authors: 'Imad Eddine Marouf, Yasser Benigmim',
    venue: 'Preprint',
    short: 'Preprint 2026',
    year: 2026,
    name: 'MOSAIC',
    image: '/assets/img/papers/card/mosaic.png',
    fullImage: '/assets/img/papers/mosaic_teaser.png',
    project: 'https://iemprog.github.io/MOSAIC/',
    paper: 'https://iemprog.github.io/MOSAIC/assets/MOSAIC.pdf',
    code: 'https://github.com/IemProg/MOSAIC',
    selected: true,
    tldr: 'Audits 12 reward-tuned image models to expose hidden mode collapse (“variety debt”) and repays up to 93% of it at 1× test-time compute—with no retraining.',
    abstract:
      'Reward post-training boosts prompt accuracy in text-to-image generators, yet standard accuracy and pass@k metrics hide severe mode collapse. Auditing 12 public models across SD3.5-Medium, FLUX.1-dev, and SDXL, we formalize this equal-accuracy shortfall as variety debt and introduce MOSAIC (Mixing Operating Settings Across Image Cells)—a training-free sampler calibration protocol that recovers +9% to +76% more distinct correct images at 1× compute.',
    bibtex: String.raw`@article{marouf2026mosaic,
  title   = {Correct, but All the Same: Reward-Tuned Image Models Lose Variety They Don't Have to Lose},
  author  = {Marouf, Imad Eddine and Benigmim, Yasser},
  journal = {arXiv preprint},
  year    = {2026}
}`,
  },
  {
    title: 'Decoupled Mode Connectivity for Base-to-Novel Generalization in Vision-Language Models',
    authors: 'Imad Eddine Marouf, Khalid Oublal, Enzo Tartaglione, Stéphane Lathuilière',
    venue: 'Conference on Neural Information Processing Systems',
    short: 'NeurIPS 2026',
    year: 2026,
    name: 'DMC',
    image: '/assets/img/papers/card/dmc.png',
    fullImage: '/assets/img/papers/dmc_overview.png',
    tldr: 'Trains two specialized prompts—one for seen classes and one for novel classes—and merges them into a single prompt at inference time.',
    project: 'https://iemprog.github.io/DMC/',
    arxiv: 'https://arxiv.org/abs/2611.09655',
    code: 'https://github.com/IemProg/DMC',
    selected: true,
    abstract:
      'Prompt learning pulls CLIP toward the classes it trains on, while novel-class generalization requires staying close to its zero-shot features. Because both objectives compete for the same prompt, DMC gives each its own prompt and merges them along a low-loss corridor at test time—paying the cost of a single prompt. Evaluated across 11 datasets.',
    bibtex: String.raw`@inproceedings{marouf2026dmc,
  title     = {Decoupled Mode Connectivity for Base-to-Novel Generalization in Vision-Language Models},
  author    = {Marouf, Imad Eddine and Oublal, Khalid and Tartaglione, Enzo and Lathuili{\`e}re, St{\'e}phane},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026}
}`,
  },
  {
    title: 'Ask and Remember: A Questions-Only Replay Strategy for Continual Visual Question Answering',
    authors: 'Imad Eddine Marouf, Enzo Tartaglione, Stéphane Lathuilière, Joost van de Weijer',
    venue: 'IEEE/CVF International Conference on Computer Vision',
    short: 'ICCV 2025',
    year: 2025,
    name: 'QUAD',
    image: '/assets/img/papers/card/quad.png',
    fullImage: '/assets/img/papers/quad_main.png',
    tldr: 'Replays only past questions—with zero stored images—to prevent forgetting in continual visual question answering.',
    arxiv: 'https://arxiv.org/abs/2502.04469',
    paper:
      'https://openaccess.thecvf.com/content/ICCV2025/papers/Marouf_Ask_and_Remember_A_Questions-Only_Replay_Strategy_for_Continual_Visual_ICCV_2025_paper.pdf',
    code: 'https://github.com/IemProg/QUAD',
    selected: true,
    abstract:
      'QUAD addresses continual visual question answering by replaying only text questions from prior tasks while storing no images at all, substantially lowering memory footprint and privacy risk. Evaluated on VQAv2 and NExT-QA.',
    bibtex: String.raw`@inproceedings{marouf2025quad,
  title     = {Ask and Remember: A Questions-Only Replay Strategy for Continual Visual Question Answering},
  author    = {Marouf, Imad Eddine and Tartaglione, Enzo and Lathuili{\`e}re, St{\'e}phane and van de Weijer, Joost},
  booktitle = {Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2025}
}`,
  },
  {
    title: 'Enhancing Plasticity for First Session Adaptation Continual Learning',
    authors: 'Imad Eddine Marouf, Subhankar Roy, Stéphane Lathuilière, Enzo Tartaglione',
    venue: 'Conference on Lifelong Learning Agents',
    short: 'CoLLAs 2025',
    year: 2025,
    name: 'PLASTIC',
    image: '/assets/img/papers/card/plastic.png',
    fullImage: '/assets/img/papers/ttacil_preview.png',
    tldr: 'Applies test-time adaptation so pretrained models keep absorbing new classes after their first training session without forgetting old ones.',
    arxiv: 'https://arxiv.org/abs/2310.11482',
    code: 'https://github.com/IemProg/PLASTIC',
    abstract:
      'PLASTIC introduces test-time adaptation into first-session-adaptation continual learning, improving model plasticity so it keeps adapting to new classes while preserving representations learned earlier.',
    bibtex: String.raw`@inproceedings{marouf2025plastic,
  title     = {Enhancing Plasticity for First Session Adaptation Continual Learning},
  author    = {Marouf, Imad Eddine and Roy, Subhankar and Lathuili{\`e}re, St{\'e}phane and Tartaglione, Enzo},
  booktitle = {Conference on Lifelong Learning Agents (CoLLAs)},
  year      = {2025}
}`,
  },
  {
    title: 'Weighted Ensemble Models Are Strong Continual Learners',
    authors: 'Imad Eddine Marouf, Subhankar Roy, Enzo Tartaglione, Stéphane Lathuilière',
    venue: 'European Conference on Computer Vision',
    short: 'ECCV 2024',
    year: 2024,
    note: 'Oral',
    name: 'CoFiMA',
    image: '/assets/img/papers/card/cofima.png',
    tldr: 'Merges model weights across sequential tasks using Fisher information to preserve prior knowledge while learning new classes.',
    arxiv: 'https://arxiv.org/abs/2312.08977',
    paper: 'https://link.springer.com/chapter/10.1007/978-3-031-73209-6_18',
    code: 'https://github.com/IemProg/CoFiMA',
    selected: true,
    abstract:
      'CoFiMA averages model weights across continual-learning tasks, weighting each parameter by its Fisher information. This simple, effective merging rule balances retention of earlier knowledge with adaptation to new tasks.',
    bibtex: String.raw`@inproceedings{marouf2024cofima,
  title     = {Weighted Ensemble Models Are Strong Continual Learners},
  author    = {Marouf, Imad Eddine and Roy, Subhankar and Tartaglione, Enzo and Lathuili{\`e}re, St{\'e}phane},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2024}
}`,
  },
  {
    title: 'Mini but Mighty: Finetuning ViTs with Mini Adapters',
    authors: 'Imad Eddine Marouf, Enzo Tartaglione, Stéphane Lathuilière',
    venue: 'IEEE/CVF Winter Conference on Applications of Computer Vision',
    short: 'WACV 2024',
    year: 2024,
    name: 'MiMi',
    image: '/assets/img/papers/card/mimi.png',
    tldr: 'Fine-tunes vision transformers with compact adapters that progressively shrink during training based on neuron importance.',
    arxiv: 'https://arxiv.org/abs/2311.03873',
    paper:
      'https://openaccess.thecvf.com/content/WACV2024/papers/Marouf_Mini_but_Mighty_Finetuning_ViTs_With_Mini_Adapters_WACV_2024_paper.pdf',
    abstract:
      'MiMi fine-tunes vision transformers using lightweight adapters that prune step by step according to a neuron-importance score, cutting parameter overhead without sacrificing transfer performance. Evaluated across 29 datasets.',
    bibtex: String.raw`@inproceedings{marouf2024mimi,
  title     = {Mini but Mighty: Finetuning {ViTs} with Mini Adapters},
  author    = {Marouf, Imad Eddine and Tartaglione, Enzo and Lathuili{\`e}re, St{\'e}phane},
  booktitle = {Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)},
  year      = {2024}
}`,
  },
];

export const THESIS = {
  title: 'Beyond Fine-Tuning: Continual Adaptation of Pretrained Vision Models',
  school: 'Télécom Paris, Institut Polytechnique de Paris',
  year: 2026,
  advisors: 'Stéphane Lathuilière & Enzo Tartaglione',
};
