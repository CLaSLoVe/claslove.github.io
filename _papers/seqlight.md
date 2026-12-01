---
title: 'Stage Light is Sequence²: Multi-Light Control via Imitation Learning'
feature_image: images/research/seqlight.webp
feature_width: 1850
feature_height: 1130
feature_alt: >-
  A music encoder and light-distribution decoder feed a sequence of goal-conditioned decisions about individual stage lights.
feature_caption: >-
  Figure 1. SeqLight predicts the overall lighting distribution for each music frame, then assigns colors and intensities to individual lights.
venue: NeurIPS 2026
level: normal
authors:
- Zijian Zhao
- Dian Jin
- Zijing Zhou
- Xiaoyu Zhang
contribution: >-
  With collaborators, learn multi-light stage control from demonstrations and retarget it across
  venues.
abstract: >-
  Music-inspired Automatic Stage Lighting Control (ASLC) has gained increasing attention in recent
  years due to the substantial time and financial costs associated with hiring and training professional
  lighting engineers. However, existing methods suffer from several notable limitations: the low
  interpretability of rule-based approaches, the restriction to single-primary-light control in
  music-to-color-space methods, and the limited transferability of music-to-controlling-parameter
  frameworks. To address these gaps, we propose SeqLight, a hierarchical deep learning framework
  that maps music to multi-light Hue-Saturation-Value (HSV) space. Our approach first customizes
  SkipBART, an end-to-end single primary light generation model, to predict the full light color
  distribution for each frame, followed by hybrid Imitation Learning (IL) techniques to derive
  an effective decomposition strategy that distributes the global color distribution among individual
  lights. Notably, the light decomposition module can be trained under varying venue-specific
  lighting configurations using only mixed light data and no professional demonstrations, thereby
  flexibly adapting across diverse venues. In this stage, we formulate the light decomposition
  task as a Goal-Conditioned Markov Decision Process (GCMDP), construct an expert demonstration
  set inspired by Hindsight Experience Replay (HER), and introduce a three-phase IL training pipeline,
  achieving strong generalization capability. To validate our IL solution for the proposed GCMDP,
  we conduct quantitative analysis to compare model performance across different training phases,
  demonstrating that our design effectively improves performance and generalization capacity.
  Furthermore, we also conduct a human study to evaluate SeqLight by comparing it with competitive
  baselines on music-conditioned light generation tasks across different music styles. The results
  show that SeqLight achieves the best overall preference scores in both in-domain and out-of-domain
  settings. The code and trained parameters of this paper is provided at the anonymous repository
  https://github.com/RS2002/SeqLight .
code_url: https://github.com/RS2002/SeqLight
paper_url: https://neurips.cc/virtual/2026/poster/150106
order: 1
publication_date: '2026'
arxiv_id: '2605.03660'
conference_title: Conference on Neural Information Processing Systems
reading_url: https://arxiv.org/abs/2605.03660
topic: Creative
---
