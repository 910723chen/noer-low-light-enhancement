# Presentation Outline

## Title

**A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods**

## Slide 1: Title

Introduce the topic and the main focus:

- low-light image enhancement
- denoising
- computational efficiency

## Slide 2: Motivation

Low-light images are difficult because they often contain:

- low brightness
- low contrast
- color shift
- visible noise
- hidden details

Main point:

> Enhancement is not only about making an image brighter.

## Slide 3: Research Problem

Research problem:

> How can we improve low-light images while preserving details, reducing noise, and keeping the method efficient?

## Slide 4: Related Work

Introduce four directions:

- Gamma Correction
- CLAHE
- HVI-CIDNet
- ReDDiT / EAMamba

## Slide 5: Research Questions

RQ1: Do deep learning methods outperform traditional methods?

RQ2: For noisy low-light images, should we denoise before or after enhancement?

RQ3: Which method has the best quality-efficiency trade-off?

## Slide 6: Dataset

Main dataset:

- LOL dataset
- paired low-light and normal-light images

Additional test:

- synthetic Gaussian noise

## Slide 7: Method Comparison

Methods:

- Gamma Correction
- CLAHE
- HVI-CIDNet
- ReDDiT optional
- EAMamba or another denoiser optional

## Slide 8: Experiment 1 - Visual Comparison

Show:

```text
Input | Ground truth | Gamma | CLAHE | HVI-CIDNet | ReDDiT optional
```

Observe:

- brightness
- color
- details
- noise

## Slide 9: Experiment 2 - Quantitative Evaluation

Metrics:

- PSNR
- SSIM
- LPIPS

Expected table:

| Method | PSNR | SSIM | LPIPS |
|---|---:|---:|---:|

## Slide 10: Experiment 3 - Noise Robustness

Compare:

- direct enhancement
- denoise then enhance
- enhance then denoise

Main question:

> Does enhancement amplify noise?

## Slide 11: Experiment 4 - Efficiency

Measure:

- runtime
- FPS
- model size

Discuss:

> A method is not practical if it is too slow for real-world use.

## Slide 12: Expected Findings

Expected results:

- Gamma is fastest but unstable.
- CLAHE improves contrast but may amplify noise.
- HVI-CIDNet gives a better balance.
- Diffusion may improve quality but is slower.
- Denoise then enhance may be more stable for noisy inputs.

## Slide 13: Conclusion

Final message:

> The best method is not simply the brightest method. It should balance image quality, noise robustness, and efficiency.
