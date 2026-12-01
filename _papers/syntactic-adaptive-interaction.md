---
title: >-
  Design of syntactic adaptive interactive system based on human perception state estimation within
  scenario context
venue: JAIHC
level: normal
authors:
- Dian Jin
- Weiwei Yu
- Gautam Srivastava
- Xinliang Yang
contribution: >-
  Estimate what an operator has not yet seen, and prompt that information for the current scene.
abstract: >-
  Adaptive interactive systems can be divided into two categories: Semantic adaptations affect
  the system’s function, and syntactic adaptations affect the presentation of information through
  the operator interface without modifying the system behavior. Although automation is becoming
  more and more important, in many situations, human operators still play an irreplaceable role,
  making the development of syntactic adaptations indispensable. However, existing syntactic adaptations
  usually do not relate to the task context, which is a critical factor to achieve syntactic adaptations.
  Besides, existing studies do not fully consider the operator’s information perception state
  under highly dynamic scenarios, thus cannot dynamically prompt accurate information to the operators.
  Aiming at the problems above, a syntactic adaptive interactive system architecture based on
  perception state estimation and context segmentation is proposed in this paper. To address the
  real-time context segmentation, a time series segmentation algorithm is proposed, which achieves
  real-time estimation of the scene and produces highly interpretable results. To address the
  problem of dynamic perception state estimation, for the first time, the concept of a perception
  stack is proposed, which can be used to estimate the perception bias in the operator’s working
  memory based on the eye movement data and generate proper prompt information according to the
  current context. The proposed design method of an adaptive syntactic interactive system was
  verified in a flight simulator. The system improves information prompts accuracy and reduces
  redundancy through these innovative mechanisms mentioned above. Comparative experiments confirm
  significant improvements in the operator’s control accuracy and control stability according
  to our evaluation criteria.
paper_url: https://doi.org/10.1007/s12652-023-04708-4
order: 18
doi: 10.1007/s12652-023-04708-4
publication_date: 2023/10/11
journal_title: Journal of Ambient Intelligence and Humanized Computing
volume: '14'
issue: '12'
issn: 1868-5137
firstpage: '16933'
lastpage: '16948'
reading_url: https://link.springer.com/article/10.1007/s12652-023-04708-4
feature_image: images/research/syntactic-adaptive-interaction.webp
feature_width: 1532
feature_height: 1103
feature_alt: >-
  A time sequence shows how the perception stack stores the last observed value for each area of interest and compares it with the current value.
feature_caption: >-
  Figure 5. The perception stack estimates what the pilot last saw in each display area. Comparing those values with the current readings identifies a possible gap in perception.
topic: HCI
---
