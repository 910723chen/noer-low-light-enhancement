# Basic Results Slide Add-On

Use these 3 slides after the original methodology slides.

## Slide A: Basic Experiment Setup

**Title:** Preliminary Baseline Experiment

Key points:

- Four controlled synthetic reference images were generated.
- Each image was converted into a low-light version and a noisy low-light version.
- Tested methods: Gamma Correction, CLAHE-like enhancement, Median Denoise, and denoise/enhance pipelines.
- Metrics: PSNR, Global SSIM, MAE, mean luminance, and runtime.

Speaker script:

> Before running large deep-learning models, I first built a small controlled baseline experiment. I generated four clean reference images, then created synthetic low-light and noisy low-light inputs. This allows us to calculate PSNR and SSIM because the clean reference is known. The goal is not to claim state-of-the-art performance, but to understand the basic behavior of traditional enhancement and denoising pipelines.

## Slide B: Average Quantitative Results

**Title:** Denoise plus enhancement gives the best baseline result

| Method | PSNR ↑ | Global SSIM ↑ | Runtime ms ↓ |
|---|---:|---:|---:|
| Low-light input | 8.64 | 0.243 | 0.53 |
| Gamma Correction | 14.42 | 0.586 | 14.86 |
| CLAHE-like | 12.19 | 0.519 | 9.06 |
| Median Denoise | 8.60 | 0.232 | 430.84 |
| Denoise -> Gamma | 15.66 | 0.632 | 435.17 |
| CLAHE -> Denoise | 13.52 | 0.625 | 499.83 |

Speaker script:

> The low-light input has very low PSNR and SSIM, which confirms that the synthetic degradation is severe. Gamma correction gives a strong improvement and is a useful baseline. CLAHE improves local contrast, but its PSNR is lower, suggesting that it may amplify noise or local artifacts. The best result in this baseline experiment is Denoise followed by Gamma Correction, with an average PSNR of 15.66 dB and Global SSIM of 0.632.

## Slide C: Interpretation

**Title:** Enhancement is useful, but noise changes the conclusion

Key points:

- Gamma Correction is simple and effective.
- CLAHE can increase local contrast, but may amplify noise.
- Median denoising alone does not solve low brightness.
- Denoising plus enhancement is more stable than a single step.
- These are preliminary synthetic results; the next step is LOL dataset plus HVI-CIDNet.

Speaker script:

> The main lesson is that low-light enhancement cannot be evaluated only by brightness. A method can make an image brighter but also amplify noise. Denoising alone is also not enough because it does not restore visibility. The best baseline behavior comes from combining denoising and enhancement. However, this is still a controlled synthetic benchmark. The next step should be to run the same evaluation on a real paired dataset, such as LOL, and include a modern deep-learning method like HVI-CIDNet.
