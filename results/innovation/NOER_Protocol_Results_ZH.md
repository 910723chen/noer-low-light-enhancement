# NOER Protocol Results

## Proposed Innovation

This project adds a small-paper-style experimental protocol named **NOER: Noise-Order Enhancement Robustness**.

Most basic low-light enhancement comparisons ask only whether a method improves image quality. NOER asks a more specific research question:

> Under increasing noise, how sensitive is a low-light enhancement method to the order of denoising and enhancement?

## What NOER Adds

NOER has three parts:

1. **Noise-level sweep**  
   Evaluate every method under several Gaussian noise levels instead of one fixed noisy input.

2. **Order sensitivity test**  
   Compare paired pipelines such as:
   - Denoise -> CLAHE
   - CLAHE -> Denoise

3. **Additional robustness metrics**  
- **Noise Robustness Slope (NRS):** slope of PSNR as noise sigma increases. A less negative slope is more stable.
   - **Order Sensitivity Index (OSI):** absolute PSNR/SSIM difference between two operation orders.
   - **Noise Amplification Index (NAI):** high-frequency residual error after processing divided by high-frequency residual error of the noisy input. Lower is better; values above 1 indicate amplification.

## Noise Sweep Setup

| Setting | Value |
|---|---|
| Scenes | 4 synthetic reference images |
| Noise levels | 0.000, 0.025, 0.055, 0.085, 0.115 |
| Compared methods | Noisy input, Gamma, CLAHE-like, Denoise -> Gamma, Gamma -> Denoise, Denoise -> CLAHE, CLAHE -> Denoise |

## Robustness Summary

| Method | Mean PSNR ↑ | PSNR-noise slope ↑ | Mean SSIM ↑ | Mean NAI ↓ |
|---|---:|---:|---:|---:|
| Noisy low-light input | 8.55 | -1.71 | 0.225 | 1.000 |
| Gamma correction | 14.24 | -37.13 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | -7.63 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | -12.04 | 0.625 | 0.592 |
| Gamma -> Denoise | 15.50 | -12.04 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 17.68 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 19.40 | 0.569 | 0.892 |

## CLAHE Order Sensitivity

| Noise sigma | OSI-PSNR | OSI-SSIM | Better order |
|---:|---:|---:|---|
| 0.000 | 0.72 | 0.046 | CLAHE -> Denoise |
| 0.025 | 1.36 | 0.084 | CLAHE -> Denoise |
| 0.055 | 1.66 | 0.111 | CLAHE -> Denoise |
| 0.085 | 1.37 | 0.103 | CLAHE -> Denoise |
| 0.115 | 0.99 | 0.082 | CLAHE -> Denoise |

## Key Findings

- Best mean PSNR across noise levels: **Denoise -> Gamma**.
- Lowest mean Noise Amplification Index: **Denoise -> Gamma**.
- Gamma and median denoising are order-insensitive in this simplified setup because gamma is a monotonic point operation.
- CLAHE is order-sensitive because it is a local histogram operation. Applying denoising after CLAHE generally performed better than denoising before CLAHE in this synthetic benchmark.
- This supports the idea that evaluation should include operation-order sensitivity, not only final PSNR under one noise level.

Note: A positive PSNR-noise slope should be interpreted carefully. In a synthetic low-light setting, added Gaussian noise can sometimes brighten dark pixels before local histogram mapping, so the slope measures sensitivity rather than guaranteed real-world robustness.

## Figures

- [PSNR noise curve](noer_psnr_noise_curve.svg)
- [Noise amplification curve](noer_nai_noise_curve.svg)

## Files

- [NOER per-scene results](../data/noer_noise_order_results.csv)
- [NOER method/noise summary](../data/noer_method_noise_summary.csv)
- [NOER robustness summary](../data/noer_robustness_summary.csv)
- [NOER order sensitivity](../data/noer_order_sensitivity.csv)
