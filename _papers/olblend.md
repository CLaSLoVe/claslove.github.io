---
title: 'olBlend: Language-Guided Molecular Blend Retrieval with Mixture Odor Prediction'
feature_order: 3
feature_image: images/research/olblend.png
feature_image_webp: images/research/olblend.webp
feature_topic: Digital Olfaction
feature_alt: Language-guided odor mixture retrieval and prediction framework
feature_caption: >-
  Starting with a scent description such as “first love,” olBlend identifies desired and
  unwanted odor notes, then ranks molecular pairs from the lab inventory.
feature_width: 3055
feature_height: 1960
venue: arXiv
level: low
authors:
- Dian Jin
- Zhechang Chen
- Qilin Liang
- Yonghui Luo
- Zixun Fu
- Defeng Sun
- Yancheng Yuan
- Xiaoming Tao
contribution: >-
  Turn a natural-language scent request into mixtures that can be prepared from a stocked inventory.
abstract: >-
  Converting open-ended natural-language odor descriptions into molecular mixtures that can be
  physically prepared from an available inventory remains an important challenge in computational
  olfaction. We propose olBlend, a language-guided framework for molecular mixture retrieval.
  olBlend first uses MixPOM to predict odor probabilities for candidate molecular pairs and stores
  these predictions for retrieval. It then uses a language model to translate each odor description
  into three types of semantic requirements: lead attributes that define the main odor, ambient
  attributes that describe its background, and absent attributes that should be avoided. A structured
  scoring algorithm uses the precomputed odor probabilities to score how well each candidate mixture
  meets these requirements, then retrieves and ranks mixtures from the available inventory. Evaluation
  on established odor datasets shows that MixPOM improves mixture odor prediction over averaged
  single-molecule predictions. Retrieval comparisons across natural-language queries demonstrate
  how background and exclusion requirements guide mixture selection. We further prepare retrieved
  formulations as physical odor samples, demonstrating the workflow from natural-language descriptions
  to realizable molecular formulations.
paper_url: https://arxiv.org/abs/2610.13188
order: 12
publication_date: 2026/10/09
arxiv_id: '2610.13188'
reading_url: https://arxiv.org/pdf/2610.13188
topic: Olfactory
---
