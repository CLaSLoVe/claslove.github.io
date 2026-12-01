---
title: >-
  A Novel Method With Encoder-Decoder for Cross-Sensor Adaptation in Surface Shape Sensing With
  Sparse Strain Sensors
venue: IEEE RA-L
feature_image: images/research/cross-sensor-adaptation.webp
feature_width: 1996
feature_height: 1530
feature_alt: >-
  Four surface shapes reconstructed from sensor array b, with pointwise errors and mean
  distance errors before and after fine-tuning.
feature_caption: >-
  Figure 5. Adapting the model to sensor array b reduces the mean distance error for each
  of the four shapes shown.
feature_source_url: https://arxiv.org/pdf/2606.05903#page=6
level: normal
authors:
- Shuo Wang
- Heng Luo
- Dian Jin
- Xiaoming Tao
contribution: >-
  Adapt a shape-sensing model to a new sensor array in about a second, using only a few labeled
  examples.
abstract: >-
  Performance variations in sensor arrays, caused by intrinsic differences or installation conditions,
  can lead to inconsistent results during shape sensing. To obtain accurate results, a large amount
  of data is usually required, and a separate model must be retrained for each sensor array, thereby
  increasing the cost and time of data acquisition, transmission, and computation. To address
  this issue, this work proposes an encoder-decoder architecture for surface shape sensing based
  on sparse strain sensors and further incorporates meta-learning and few-shot adaptation strategies
  to enable adaptation across different groups of sensor arrays. Experimental results demonstrate
  that, after the cross-sensor adaptation, a newly deployed sensor array achieves a sensing error
  of approximately 4.0 mm relying on less than 5.0% newly labeled data and requiring an adaptation
  time of under 1 s, which represents a substantial improvement from 23.0 mm error without adaptation
  and 20-minute data collection time required to train a new model. Moreover, the number of points
  with errors below 5.0 mm increased by more than 65.0%. These results indicate that the proposed
  method can substantially reduce the cost and training burden of surface shape sensing, and it
  has broad potential applications in soft robotics and wearable devices.
paper_url: https://doi.org/10.1109/lra.2026.3699130
order: 14
doi: 10.1109/lra.2026.3699130
publication_date: '2026'
journal_title: IEEE Robotics and Automation Letters
volume: '11'
issue: '7'
issn: 2377-3766
firstpage: '8600'
lastpage: '8607'
topic: HCI
---
