---
title: >-
  Magnitude-Modulated Equivariant Adapter for Parameter-Efficient Fine-Tuning of Equivariant Graph
  Neural Networks
feature_image: images/research/mmea.webp
feature_width: 1471
feature_height: 1500
feature_alt: >-
  A frozen equivariant linear layer runs alongside a trainable branch that predicts scalar gates for each tensor order.
feature_caption: >-
  Figure 1. MMEA adapts a frozen equivariant layer by learning how much to scale each feature channel.
venue: AAAI
venue_name: AAAI Conference on Artificial Intelligence
level: normal
authors:
- Dian Jin
- Yancheng Yuan
- Xiaoming Tao
contribution: >-
  Adapt equivariant models to new chemical settings with fewer trainable parameters while preserving
  symmetry.
abstract: >-
  Pretrained equivariant graph neural networks based on spherical harmonics offer efficient and
  accurate alternatives to computationally expensive ab-initio methods, yet adapting them to new
  tasks and chemical environments still requires fine-tuning. Conventional parameter-efficient
  fine-tuning (PEFT) techniques, such as Adapters and LoRA, typically break symmetry, making them
  incompatible with those equivariant architectures. ELoRA, recently proposed, is the first equivariant
  PEFT method. It achieves improved parameter efficiency and performance on many benchmarks. However,
  the relatively high degrees of freedom it retains within each tensor order can still perturb
  pretrained feature distributions and ultimately degrade performance. To address this, we present
  Magnitude-Modulated Equivariant Adapter (MMEA), a novel equivariant fine-tuning method which
  employs lightweight scalar gating to modulate feature magnitudes on a per-order and per-multiplicity
  basis. We demonstrate that MMEA preserves strict equivariance and, across multiple benchmarks,
  consistently improves energy and force predictions to state-of-the-art levels while training
  fewer parameters than competing approaches. These results suggest that, in many practical scenarios,
  modulating channel magnitudes is sufficient to adapt equivariant models to new chemical environments
  without breaking symmetry, pointing toward a new paradigm for equivariant PEFT design.
code_url: https://github.com/CLaSLoVe/MMEA
paper_url: https://ojs.aaai.org/index.php/AAAI/article/view/37013
order: 3
publication_date: 2026/03/14
arxiv_id: '2511.06696'
doi: 10.1609/aaai.v40i1.37013
journal_title: Proceedings of the AAAI Conference on Artificial Intelligence
volume: '40'
issue: '1'
firstpage: '498'
lastpage: '506'
issn: 2374-3468
reading_url: https://arxiv.org/pdf/2511.06696
topic: AI4Sci
---
