# Experiment Plan

## Research Goal

比較傳統與深度學習低光影像增強方法，觀察它們在三個面向上的 trade-off：

1. Image quality
2. Noise robustness
3. Computational efficiency

## Minimum Viable Experiment

如果時間有限，建議至少完成以下三個方法：

```text
Input low-light image
    -> Gamma Correction
    -> CLAHE
    -> HVI-CIDNet
```

這樣已經可以形成完整研究，因為它包含：

- one simple baseline
- one traditional image-processing baseline
- one recent deep-learning method

## Full Experiment

完整版本可以加入：

```text
Input low-light image
    -> Gamma Correction
    -> CLAHE
    -> HVI-CIDNet
    -> ReDDiT
    -> EAMamba / denoising model
```

## Dataset

### Main Dataset

**LOL dataset**

Use:

- low-light image as input
- normal-light image as ground truth

Reason:

- paired dataset
- suitable for PSNR and SSIM
- commonly used in low-light enhancement papers

### Synthetic Noisy Dataset

Create noisy low-light images:

```python
noisy = low_light + gaussian_noise
```

Recommended noise levels:

```text
sigma = 10
sigma = 25
sigma = 50
```

This allows the research to test whether enhancement methods amplify noise.

## Methods

### 1. Gamma Correction

Purpose:

- fastest brightness baseline
- easy to implement

Expected issue:

- may cause over-exposure
- may not handle color and noise well

### 2. CLAHE

Purpose:

- traditional contrast enhancement baseline
- improves local contrast

Expected issue:

- can amplify noise in dark regions

### 3. HVI-CIDNet

Purpose:

- main modern low-light enhancement method
- designed specifically for low-light enhancement

Expected advantage:

- better color and detail preservation than traditional methods

### 4. ReDDiT

Purpose:

- diffusion-based comparison
- useful for discussing quality vs. runtime

Expected issue:

- likely slower than lightweight methods

### 5. EAMamba or Another Denoiser

Purpose:

- efficient restoration / denoising comparison
- useful for testing whether denoising before enhancement helps

Note:

- If EAMamba pretrained model is not convenient to run, use a simpler denoising baseline such as OpenCV Non-local Means or BM3D.

## Experiment 1: Visual Comparison

### Objective

Show how each method changes brightness, contrast, color, detail, and noise.

### Layout

For each test image:

```text
Low-light input | Ground truth | Gamma | CLAHE | HVI-CIDNet | ReDDiT optional
```

### What to observe

- Is the image bright enough?
- Are colors natural?
- Are edges and textures preserved?
- Is noise amplified?
- Are there artifacts?

## Experiment 2: Quantitative Quality Evaluation

### Metrics

| Metric | Direction | Purpose |
|---|---:|---|
| PSNR | Higher | Pixel-level accuracy |
| SSIM | Higher | Structural similarity |
| LPIPS | Lower | Perceptual similarity |

### Table Template

| Method | PSNR ↑ | SSIM ↑ | LPIPS ↓ |
|---|---:|---:|---:|
| Gamma Correction | | | |
| CLAHE | | | |
| HVI-CIDNet | | | |
| ReDDiT | | | |

## Experiment 3: Noise Robustness Test

### Objective

Test whether low-light enhancement methods remain stable when input contains noise.

### Pipelines

| Pipeline | Description |
|---|---|
| Direct enhance | noisy low-light -> enhancement |
| Denoise then enhance | noisy low-light -> denoise -> enhancement |
| Enhance then denoise | noisy low-light -> enhancement -> denoise |

### Research question

```text
Is it better to denoise before or after low-light enhancement?
```

### Table Template

| Pipeline | PSNR ↑ | SSIM ↑ | LPIPS ↓ | Visual noise |
|---|---:|---:|---:|---|
| Direct enhance | | | | |
| Denoise -> enhance | | | | |
| Enhance -> denoise | | | | |

## Experiment 4: Efficiency Evaluation

### Objective

Measure whether the method is practical.

### Metrics

| Metric | Meaning |
|---|---|
| Runtime per image | seconds/image |
| FPS | images per second |
| Model size | MB |
| GPU memory | optional |

### Table Template

| Method | Runtime ↓ | FPS ↑ | Model size ↓ |
|---|---:|---:|---:|
| Gamma Correction | | | |
| CLAHE | | | |
| HVI-CIDNet | | | |
| ReDDiT | | | |

## Final Analysis Structure

When analyzing results, use this order:

1. Compare traditional methods vs deep learning methods.
2. Discuss whether higher PSNR matches better visual quality.
3. Explain whether enhancement amplifies noise.
4. Compare runtime and practical usability.
5. Answer the three research questions.

## Expected Conclusion Format

Example:

```text
HVI-CIDNet provides the best balance between visual quality and efficiency among the tested methods. Gamma correction is fast but unstable, while CLAHE improves contrast but may amplify noise. Diffusion-based enhancement can produce strong perceptual quality, but its runtime makes it less suitable for real-time applications. For noisy low-light inputs, denoising before enhancement is generally more stable than enhancing directly.
```
