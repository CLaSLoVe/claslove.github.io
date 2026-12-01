---
title: 'Automatic Stage Lighting Control: Is it a Rule-Driven Process or Generative Task?'
feature_image: images/research/skip-bart.webp
feature_width: 1515
feature_height: 1500
feature_alt: >-
  Audio and lighting from a live video enter separate embedding layers. Skip connections link the music embeddings to the light decoder.
feature_caption: >-
  Figure 1. Skip-BART uses the music at each frame to predict the hue and intensity of the primary stage light.
venue: ICLR 2026
level: normal
authors:
- Zijian Zhao
- Dian Jin
- Zijing Zhou
- Xiaoyu Zhang
contribution: With collaborators, generate human-like stage lighting directly from music.
abstract: >-
  Stage lighting is a vital component in live music performances, shaping an engaging experience
  for both musicians and audiences. In recent years, Automatic Stage Lighting Control (ASLC) has
  attracted growing interest due to the high costs of hiring or training professional lighting
  engineers. However, most existing ASLC solutions only classify music into limited categories
  and map them to predefined light patterns, resulting in formulaic and monotonous outcomes that
  lack rationality. To address this gap, this paper presents Skip-BART, an end-to-end model that
  directly learns from experienced lighting engineers and predict vivid, human-like stage lighting.
  To the best of our knowledge, this is the first work to conceptualize ASLC as a generative task
  rather than merely a classification problem. Our method adapts the BART model to take audio
  music as input and produce light hue and value (intensity) as output, incorporating a novel
  skip connection mechanism to enhance the relationship between music and light within the frame
  grid. To address the lack of available datasets, we create the first stage lighting dataset,
  along with several pre-training and transfer learning techniques to improve model training with
  limited data. We validate our method through both quantitative analysis and an human evaluation,
  demonstrating that Skip-BART outperforms conventional rule-based methods across all evaluation
  metrics and shows only a limited gap compared to real lighting engineers. The self-collected
  dataset, code, and trained model parameters of this paper are provided at https://github.com/RS2002/Skip-BART
  .
code_url: https://github.com/RS2002/Skip-BART
paper_url: >-
  https://proceedings.iclr.cc/paper_files/paper/2026/hash/dc48c738d3ef8c81b6e968453a84a819-Abstract-Conference.html
order: 2
publication_date: 2026/04/20
arxiv_id: '2506.01482'
conference_title: International Conference on Learning Representations
volume: '2026'
firstpage: '136041'
lastpage: '136064'
reading_url: https://arxiv.org/abs/2506.01482
topic: Creative
---
