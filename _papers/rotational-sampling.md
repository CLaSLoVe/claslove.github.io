---
title: 'Rotational Sampling: A Plug-and-Play Encoder for Rotation-Invariant 3D Molecular GNNs'
feature_image: images/research/rotational-sampling.webp
feature_width: 1850
feature_height: 747
feature_alt: >-
  A molecular graph passes through a message-passing network while atomic coordinates pass through a 3D encoder. Both branches feed a regression head.
feature_caption: >-
  Figure 1. The model combines a graph representation of the molecule with the geometry learned from rotated atomic coordinates.
venue: arXiv
level: low
authors:
- Dian Jin
contribution: >-
  Give 3D molecular models approximate rotation invariance through a lightweight plug-in encoder.
abstract: >-
  Graph neural networks (GNNs) have achieved remarkable success in molecular property prediction.
  However, traditional graph representations struggle to effectively encode the inherent 3D spatial
  structures of molecules, as molecular orientations in 3D space introduce significant variability,
  severely limiting model generalization and robustness. Existing approaches primarily focus on
  rotation-invariant and rotation-equivariant methods. Invariant methods often rely heavily on
  prior knowledge and lack sufficient generalizability, while equivariant methods suffer from
  high computational costs. To address these limitations, this paper proposes a novel plug-and-play
  3D encoding module leveraging rotational sampling. By computing the expectation over the SO(3)
  rotational group, the method naturally achieves approximate rotational invariance. Furthermore,
  by introducing a carefully designed post-alignment strategy, strict invariance can be achieved
  without compromising performance. Experimental evaluations on the QM9 and C10 Datasets demonstrate
  superior predictive accuracy, robustness, and generalization performance compared to existing
  methods. Moreover, the proposed approach maintains low computational complexity and enhanced
  interpretability, providing a promising direction for efficient and effective handling of 3D
  molecular information in drug discovery and material design.
paper_url: https://arxiv.org/abs/2507.01073
order: 7
publication_date: 2025/07/01
arxiv_id: '2507.01073'
reading_url: https://arxiv.org/pdf/2507.01073
topic: AI4Sci
---
