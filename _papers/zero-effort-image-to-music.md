---
title: 'Zero-Effort Image-to-Music Generation: An Interpretable RAG-based VLM Approach'
feature_image: images/research/zero-effort-image-to-music.webp
feature_width: 1850
feature_height: 679
feature_alt: >-
  An image and retrieved examples feed a vision-language model. A score evaluator guides refinement, and an attention map highlights parts of the source image.
feature_caption: >-
  Figure 1. Retrieved examples guide the model as it writes and refines music in ABC notation. An attention map and a written explanation connect the music to the image.
venue: ICMR
venue_name: ACM International Conference on Multimedia Retrieval
level: normal
authors:
- Zijian Zhao
- Dian Jin
- Zijing Zhou
contribution: >-
  With collaborators, turn an image into explainable music with a vision-language model and no
  extra training.
abstract: >-
  Recently, Image-to-Music (I2M) generation has garnered significant attention, with potential
  applications in fields such as gaming, advertising, and multi-modal art creation. However, due
  to the ambiguous and subjective nature of I2M tasks, most end-to-end methods lack interpretability,
  leaving users puzzled about the generation results. Even methods based on emotion mapping face
  controversy, as emotion represents only a singular aspect of art. Additionally, most learning-based
  methods require substantial computational resources and large datasets for training, hindering
  accessibility for common users. To address these challenges, we propose the first Vision Language
  Model (VLM)-based I2M framework that offers high interpretability and low computational cost.
  Specifically, we utilize ABC notation to bridge the text and music modalities, enabling the
  VLM to generate music using natural language. We then apply multi-modal Retrieval-Augmented
  Generation (RAG) and self-refinement techniques to allow the VLM to produce high-quality music
  without external training. Furthermore, we leverage the generated motivations in text and the
  attention maps from the VLM to provide explanations for the generated results in both text and
  image modalities. To validate our method, we conduct both human studies and machine evaluations,
  where our method outperforms others in terms of music quality and music-image consistency, indicating
  promising results. Our code is available at https://github.com/RS2002/Image2Music .
code_url: https://github.com/RS2002/Image2Music
paper_url: https://doi.org/10.1145/3805622.3810723
order: 6
publication_date: 2026/06/15
arxiv_id: '2509.22378'
doi: 10.1145/3805622.3810723
conference_title: Proceedings of the 2026 International Conference on Multimedia Retrieval
firstpage: '2793'
lastpage: '2797'
reading_url: https://arxiv.org/pdf/2509.22378
topic: Creative
---
