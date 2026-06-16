# NOER: A Preliminary Synthetic Protocol for Noise-Order Robustness in Low-Light Enhancement Pipelines

## Abstract

Low-light image enhancement methods are usually evaluated by brightness recovery, perceptual quality, or similarity to a normal-light reference. However, real low-light images often contain visible sensor noise, and enhancement operations can amplify this noise. This draft proposes NOER, a preliminary Noise-Order Enhancement Robustness protocol for evaluating low-light enhancement pipelines under controlled synthetic noise. Instead of testing a method under only one input condition, NOER evaluates performance across multiple noise levels and compares whether denoising should be applied before or after enhancement. The protocol uses three complementary measurements: Noise Robustness Slope (NRS), Order Sensitivity Index (OSI), and Noise Amplification Index (NAI). Preliminary synthetic experiments show that the Denoise -> Gamma pipeline gives the strongest PSNR and SSIM among the tested traditional baselines, while CLAHE-based enhancement is more sensitive to operation order. These findings suggest that low-light enhancement research should evaluate not only enhancement quality, but also noise robustness and pipeline order.

## 1. Introduction

Low-light image enhancement aims to recover a clearer and brighter image from an underexposed input. This task is important for photography, surveillance, autonomous driving, mobile imaging, and medical or industrial visual inspection. In practice, low-light images are difficult because they often contain both weak illumination and strong noise. If an algorithm brightens the image but also amplifies sensor noise, the final result may look visually worse even when the brightness improves.

Many image enhancement studies report metrics such as PSNR, SSIM, LPIPS, or visual comparison on paired datasets. These metrics are useful, but they do not always isolate how robust a pipeline is to increasing input noise. In addition, practical enhancement pipelines often combine denoising and enhancement, yet the order of these operations is rarely evaluated as a separate variable.

This work introduces a small evaluation protocol called NOER. The purpose is not to propose a new enhancement model, but to provide a structured way to test whether a low-light enhancement pipeline remains stable when noise level and operation order change.

## 2. Research Questions

This study focuses on three questions:

1. How does increasing input noise affect the output quality of basic low-light enhancement pipelines?
2. Does the order of denoising and enhancement change the final result?
3. Can a simple protocol quantify both noise amplification and order sensitivity?

## 3. Proposed Method: NOER Protocol

NOER evaluates enhancement pipelines through three parts: a noise-level sweep, an order sensitivity test, and robustness-oriented metrics.

### 3.1 Noise-Level Sweep

Each synthetic low-light image is tested under several Gaussian noise levels:

```text
sigma = 0.000, 0.025, 0.055, 0.085, 0.115
```

This sweep makes it possible to observe whether a method degrades gradually, remains stable, or amplifies noise when the input becomes more corrupted.

### 3.2 Order Sensitivity Test

The protocol compares two operation orders for each enhancement family:

```text
Denoise -> Gamma
Gamma -> Denoise
Denoise -> CLAHE
CLAHE -> Denoise
```

This test directly asks whether denoising should be placed before or after enhancement.

### 3.3 Metrics

| Metric | Definition | Interpretation |
|---|---|---|
| NRS | Slope of PSNR as noise sigma increases | More negative values indicate stronger degradation under noise. |
| OSI | Difference between two operation orders in PSNR or SSIM | Larger values indicate stronger order sensitivity. |
| NAI | Output high-frequency residual error divided by noisy-input residual error | Values above 1 indicate noise or high-frequency error amplification. |

## 4. Experimental Setup

The preliminary experiment uses a controlled synthetic benchmark with four reference scenes:

- object scene
- document scene
- texture scene
- street-like scene

Each clean reference image is converted into a low-light version, then Gaussian noise is added at the selected sigma levels. The following methods and pipelines are evaluated:

- noisy low-light input
- Gamma Correction
- CLAHE-like enhancement
- Denoise -> Gamma
- Gamma -> Denoise
- Denoise -> CLAHE
- CLAHE -> Denoise

The evaluation uses PSNR, global SSIM, MAE, NAI, and runtime.

## 5. Results

### 5.1 Robustness Summary

| Method | Mean PSNR | PSNR-noise slope | Mean SSIM | Mean NAI |
|---|---:|---:|---:|---:|
| Noisy low-light input | 8.55 | -1.71 | 0.225 | 1.000 |
| Gamma Correction | 14.24 | -37.13 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | -7.63 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | -12.04 | 0.625 | 0.592 |
| Gamma -> Denoise | 15.50 | -12.04 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 17.68 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 19.40 | 0.569 | 0.892 |

### 5.2 Order Sensitivity for CLAHE-Based Pipelines

| Noise sigma | CLAHE OSI-PSNR | CLAHE OSI-SSIM | Better order |
|---:|---:|---:|---|
| 0.000 | 0.72 | 0.046 | CLAHE -> Denoise |
| 0.025 | 1.36 | 0.084 | CLAHE -> Denoise |
| 0.055 | 1.66 | 0.111 | CLAHE -> Denoise |
| 0.085 | 1.37 | 0.103 | CLAHE -> Denoise |
| 0.115 | 0.99 | 0.082 | CLAHE -> Denoise |

## 6. Discussion

The preliminary results show that Denoise -> Gamma achieves the best average PSNR and SSIM among the tested traditional pipelines. It also has the lowest mean NAI, suggesting that denoising before gamma correction can control high-frequency residual error in this synthetic setting.

Gamma -> Denoise and Denoise -> Gamma produce nearly identical results in this experiment. This is plausible because gamma correction is a monotonic point operation, and the median denoising baseline interacts with it in a relatively stable way.

CLAHE-based pipelines behave differently. CLAHE -> Denoise consistently outperforms Denoise -> CLAHE in PSNR and SSIM across all tested noise levels. This suggests that local histogram-based enhancement is more sensitive to operation order. If denoising is applied before CLAHE, the enhancement step may still create or emphasize local artifacts. If CLAHE is applied first and denoising is applied afterward, some amplified local noise can be reduced.

The positive PSNR-noise slopes observed for some CLAHE-based pipelines should not be interpreted as a general improvement from noise. They are a synthetic-benchmark artifact caused by the interaction between low-light intensity distribution, added noise, and histogram mapping. This reinforces the need to report the full protocol rather than relying on a single metric.

## 7. Limitations

This is a preliminary synthetic experiment. It does not replace evaluation on real paired low-light datasets such as LOL. Gaussian noise is also simpler than real sensor noise, which may include signal-dependent noise, color channel imbalance, compression artifacts, and spatially varying patterns. The denoising method used here is a basic median-style baseline rather than a modern learned denoiser.

Future work should test NOER on real low-light datasets, include stronger deep-learning enhancement models such as HVI-CIDNet or ReDDiT, and compare classical and learned denoisers under the same protocol.

## 8. Conclusion

This draft presents NOER, a preliminary protocol for evaluating noise-level and operation-order robustness in low-light enhancement pipelines. The main contribution is a structured experimental design that treats noise level and denoise/enhance order as explicit variables. Preliminary results indicate that Denoise -> Gamma is the strongest tested baseline under this synthetic benchmark, while CLAHE-based enhancement is more order-sensitive. NOER can be used as a small-paper contribution because it provides a reproducible way to analyze robustness beyond standard enhancement quality.

## References

- HVI-CIDNet: https://arxiv.org/abs/2502.20272
- ReDDiT: https://arxiv.org/abs/2410.12346
- EAMamba: https://arxiv.org/abs/2506.22246
- RetinexNet / LOL dataset: https://arxiv.org/abs/1808.04560
