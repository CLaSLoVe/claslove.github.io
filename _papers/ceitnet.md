---
title: >-
  Efficient Equivariant High-Order Crystal Tensor Prediction via Cartesian Local-Environment Many-Body
  Coupling
feature_order: 1
feature_image: images/research/ceitnet.png
feature_image_webp: images/research/ceitnet.webp
feature_topic: AI for Science
feature_alt: CEITNet architecture from crystal structures to equivariant tensor predictions
feature_caption: >-
  CEITNet builds a tensor for each atom’s local environment, combines the atomic
  contributions, and applies crystal symmetry to predict the output tensor.
feature_source_url: https://github.com/CLaSLoVe/ceitnet/blob/main/net.png
feature_width: 1773
feature_height: 615
venue: ICML 2026
level: normal
authors:
- Dian Jin
- Yancheng Yuan
- Xiaoming Tao
contribution: Efficiently predict direction-dependent higher-order crystal properties.
abstract: >-
  End-to-end prediction of high-order crystal tensor properties from atomic structures remains
  challenging: while spherical-harmonic equivariant models are expressive, their Clebsch-Gordan
  tensor products incur substantial compute and memory costs for higher-order targets. We propose
  the Cartesian Environment Interaction Tensor Network (CEITNet), an approach that constructs
  a multi-channel Cartesian local environment tensor for each atom and performs flexible many-body
  mixing via learnable channel-space interactions. By performing learning in channel space and
  using Cartesian tensor bases to assemble equivariant outputs, CEITNet enables efficient construction
  of high-order tensor. Across benchmark datasets for order-2 dielectric, order-3 piezoelectric,
  and order-4 elastic tensor prediction, CEITNet surpasses prior high-order prediction methods
  on key accuracy criteria while offering high computational efficiency.
code_url: https://github.com/CLaSLoVe/ceitnet
paper_url: https://proceedings.mlr.press/v306/jin26p.html
order: 4
publication_date: 2026/09/29
arxiv_id: '2602.04323'
conference_title: International Conference on Machine Learning
firstpage: '54193'
lastpage: '54208'
issn: 2640-3498
volume: '306'
reading_url: https://arxiv.org/abs/2602.04323
topic: AI4Sci
---
