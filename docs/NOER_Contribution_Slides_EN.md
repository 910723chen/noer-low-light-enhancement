# NOER Contribution Slide Add-On

Use these slides if you want the research to look less like a simple method comparison and more like a small paper.

## Slide 1: Proposed Contribution

**Title:** NOER: Noise-Order Enhancement Robustness

Key points:

- Low-light enhancement is usually evaluated under one fixed noisy condition.
- Real low-light images contain different noise levels.
- The order of denoising and enhancement can change the result.
- NOER evaluates both noise robustness and operation-order sensitivity.

Speaker script:

> To add a research contribution, I propose a small evaluation protocol called NOER, which stands for Noise-Order Enhancement Robustness. The idea is that low-light enhancement should not only be tested under one fixed noisy condition. We should also test whether the result changes when noise level increases, and whether denoising should be applied before or after enhancement.

## Slide 2: NOER Metrics

**Title:** Three additional robustness metrics

| Metric | Meaning |
|---|---|
| NRS | PSNR slope as noise sigma increases |
| OSI | PSNR/SSIM difference between operation orders |
| NAI | high-frequency residual amplification ratio |

Speaker script:

> NOER adds three measurements. The first is Noise Robustness Slope, which measures how PSNR changes as noise increases. The second is Order Sensitivity Index, which measures the difference between two pipeline orders, such as Denoise then CLAHE versus CLAHE then Denoise. The third is Noise Amplification Index, which checks whether processing increases high-frequency residual error compared with the noisy input.

## Slide 3: NOER Results

**Title:** Operation order matters for local histogram enhancement

| Method | Mean PSNR ↑ | Mean SSIM ↑ | Mean NAI ↓ |
|---|---:|---:|---:|
| Gamma Correction | 14.24 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 0.569 | 0.892 |

Speaker script:

> The preliminary NOER results show that Denoise followed by Gamma gives the best mean PSNR and the lowest noise amplification index. For CLAHE, the order matters. CLAHE followed by denoising performs better than denoising followed by CLAHE in this synthetic benchmark. This suggests that the evaluation should include pipeline order, not only the final enhancement method.

## Slide 4: Small-Paper Claim

**Title:** Contribution statement

Main claim:

> NOER provides a lightweight and reproducible way to evaluate low-light enhancement pipelines under increasing noise and different denoising/enhancement orders.

Speaker script:

> The contribution of this work is not a new neural network model. Instead, it is an experimental protocol. NOER is lightweight, reproducible, and useful for comparing enhancement pipelines. It can be extended later to real datasets such as LOL and deep-learning methods such as HVI-CIDNet.
