# A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods

## Abstract

Low-light image enhancement is an important image processing task because many real images are captured under weak illumination. A low-light image usually suffers from low visibility, weak contrast, color distortion, and visible noise. Enhancement methods can improve brightness and contrast, but they may also amplify sensor noise. Therefore, a practical study should evaluate not only visual quality, but also noise robustness and computational efficiency.

This report studies traditional enhancement methods and recent research directions for low-light image restoration. The main baseline methods are Gamma Correction and CLAHE. The modern deep-learning references include HVI-CIDNet, ReDDiT, and efficient restoration models such as EAMamba. The project also proposes a small experimental contribution called NOER, a Noise-Order Enhancement Robustness protocol. NOER evaluates whether low-light pipelines are robust across noise levels and whether denoising should be applied before or after enhancement.

The preliminary experiment uses a synthetic benchmark with controlled low-light images and Gaussian noise. Results show that simple brightness enhancement can improve PSNR and SSIM, but contrast-based enhancement such as CLAHE can be sensitive to noise and operation order. The Denoise -> Gamma pipeline achieves the strongest preliminary PSNR and SSIM among the tested baselines. These results support the main idea that low-light enhancement should be evaluated together with denoising order and noise robustness.

## 1. Research Motivation

Low-light enhancement is more than increasing pixel intensity. In real images, weak illumination reduces signal strength, and the captured image often contains noise from the camera sensor. When an enhancement method brightens the image, the noise can become more visible. This creates a practical trade-off among visibility, noise level, detail preservation, color fidelity, and runtime.

This problem is important because low-light images appear in many applications:

- mobile photography
- surveillance and security cameras
- autonomous driving at night
- medical or industrial image inspection
- robotics and visual navigation

A good enhancement method should make the image easier to understand while avoiding severe artifacts and excessive noise amplification.

## 2. Background

### 2.1 Low-Light Image Enhancement

Low-light image enhancement, often abbreviated as LLIE, aims to recover a visually clear normal-light image from a dark input image. Traditional methods such as Gamma Correction and CLAHE adjust intensity or local contrast. Deep-learning methods learn a mapping from low-light images to enhanced normal-light images, usually with paired or unpaired training data.

### 2.2 Denoising in Low-Light Images

Noise is a major problem in low-light images because weak illumination reduces the signal-to-noise ratio. If enhancement is applied directly to a noisy low-light image, the noise may be amplified together with useful image structures. Therefore, denoising is closely related to low-light enhancement.

However, the order of denoising and enhancement is not trivial. Denoising before enhancement may remove noise early, but it can also remove weak details. Enhancement before denoising may recover contrast first, but it can make noise stronger and harder to remove.

### 2.3 Efficiency

Efficiency matters because image enhancement is often used in real-time or resource-limited environments. Traditional methods are usually fast and simple. Deep-learning models can achieve better quality, but some models require GPU acceleration, large memory, or long inference time. Diffusion-based methods can produce high-quality images but are often computationally expensive. Efficient state-space or lightweight restoration models are active research directions.

## 3. Related Work

### 3.1 RetinexNet and the LOL Dataset

RetinexNet is based on Retinex theory, which separates an image into reflectance and illumination components. The LOL dataset provides paired low-light and normal-light images, making it suitable for full-reference metrics such as PSNR and SSIM. It is a common benchmark for low-light enhancement research.

### 3.2 HVI-CIDNet

HVI-CIDNet introduces a color-space design for low-light enhancement and aims to reduce color bias and artifacts. It represents a modern deep-learning LLIE method and is useful as a main reference model for this project.

### 3.3 ReDDiT

ReDDiT uses diffusion-based enhancement with efficiency-oriented refinement or distillation. It is useful for discussing the trade-off between perceptual quality and runtime. Diffusion-based methods may improve visual quality, but they can also be slower than lightweight methods.

### 3.4 EAMamba

EAMamba represents an efficient image restoration direction based on state-space modeling. It is relevant because low-light enhancement and denoising both require restoration of image structure. Efficient restoration models are useful when the project discusses practical deployment and runtime.

## 4. Research Gap

Many LLIE comparisons focus on brightness, color fidelity, and perceptual quality. These are important, but real low-light inputs also contain noise. A method may look better on a clean or mildly noisy image but fail when input noise increases. In addition, the order of denoising and enhancement can strongly affect the final output, especially for local contrast enhancement methods.

The gap can be summarized as follows:

> Existing LLIE comparisons often focus on enhancement quality, but less directly compare enhancement quality, noise robustness, and computational efficiency under the same experimental structure.

This project addresses that gap by testing both enhancement quality and noise/order robustness.

## 5. Research Questions

**RQ1:** How do traditional and deep-learning low-light enhancement methods differ in image quality and efficiency?

**RQ2:** For noisy low-light images, is it better to denoise before enhancement or after enhancement?

**RQ3:** Can a simple protocol measure the trade-off among image quality, noise robustness, and runtime?

## 6. Hypotheses

**H1:** HVI-CIDNet should outperform Gamma Correction and CLAHE in PSNR, SSIM, and visual quality when the official pretrained model and paired dataset are used.

**H2:** CLAHE may improve local contrast, but it can amplify noise in dark regions.

**H3:** Diffusion-based enhancement may achieve strong perceptual quality, but runtime is likely higher than lightweight baselines.

**H4:** For noisy low-light inputs, denoising before enhancement is often more stable than enhancing first, especially when the enhancement method amplifies local contrast.

## 7. Methodology

### 7.1 Methods Compared

| Type | Method | Purpose |
|---|---|---|
| Traditional | Gamma Correction | Simple brightness baseline |
| Traditional | CLAHE | Contrast enhancement baseline |
| Deep LLIE | HVI-CIDNet | Main modern low-light enhancement model |
| Optional deep model | ReDDiT | Diffusion-based quality-efficiency comparison |
| Optional restoration model | EAMamba or another denoiser | Denoising and restoration comparison |

If time is limited, the minimum complete experiment should include Gamma Correction, CLAHE, and one modern deep-learning method such as HVI-CIDNet.

### 7.2 Dataset

The ideal dataset is a paired low-light dataset such as LOL:

- low-light image as input
- normal-light image as ground truth

Paired data allows PSNR and SSIM to be computed directly.

For the preliminary experiment in this project, a controlled synthetic benchmark is used. Clean reference images are darkened to form low-light inputs, then Gaussian noise is added:

```text
noisy low-light image = low-light image + Gaussian noise
```

This setup is limited, but it allows controlled testing of noise robustness.

### 7.3 Experimental Pipelines

The experiment compares four pipeline types:

```text
Low-light image -> Enhancement method -> Enhanced output
```

```text
Noisy low-light image -> Enhancement method -> Output
```

```text
Noisy low-light image -> Denoising -> Enhancement -> Output
```

```text
Noisy low-light image -> Enhancement -> Denoising -> Output
```

### 7.4 Evaluation Metrics

| Metric | Direction | Meaning |
|---|---:|---|
| PSNR | Higher is better | Pixel-level similarity to ground truth |
| SSIM | Higher is better | Structural similarity |
| LPIPS | Lower is better | Perceptual distance |
| Runtime | Lower is better | Processing time per image |
| Model size | Lower is better | Deployment cost |
| Visual comparison | Qualitative | Brightness, color, detail, noise, and artifacts |

For the NOER protocol, three additional robustness measurements are used:

| Metric | Meaning |
|---|---|
| Noise Robustness Slope (NRS) | Measures how PSNR changes as noise level increases. |
| Order Sensitivity Index (OSI) | Measures the difference between two operation orders. |
| Noise Amplification Index (NAI) | Measures whether the output amplifies high-frequency residual error. |

## 8. Preliminary Experiment

### 8.1 Experimental Setup

The preliminary experiment uses four synthetic clean reference scenes:

- object scene
- document scene
- texture scene
- street-like scene

Each reference image is converted into a low-light image. Gaussian noise is then added to create noisy low-light inputs. The image size is 256 x 256. The tested methods are:

| Method | Input |
|---|---|
| Low-light input | low-light image |
| Gamma Correction | noisy low-light image |
| CLAHE-like enhancement | noisy low-light image |
| Median Denoise | noisy low-light image |
| Denoise -> Gamma | noisy low-light image |
| Gamma -> Denoise | noisy low-light image |
| Denoise -> CLAHE | noisy low-light image |
| CLAHE -> Denoise | noisy low-light image |

### 8.2 Average Quantitative Results

| Method | PSNR | Global SSIM | MAE | Mean luminance | Runtime ms |
|---|---:|---:|---:|---:|---:|
| Low-light input | 8.64 | 0.243 | 0.3487 | 0.130 | 0.53 |
| Gamma Correction | 14.42 | 0.586 | 0.1645 | 0.401 | 14.86 |
| CLAHE-like | 12.19 | 0.519 | 0.2109 | 0.289 | 9.06 |
| Median Denoise | 8.60 | 0.232 | 0.3488 | 0.130 | 430.84 |
| Denoise -> Gamma | 15.66 | 0.632 | 0.1441 | 0.417 | 435.17 |
| Gamma -> Denoise | 15.66 | 0.632 | 0.1441 | 0.417 | 525.93 |
| Denoise -> CLAHE | 11.87 | 0.513 | 0.2319 | 0.238 | 514.44 |
| CLAHE -> Denoise | 13.52 | 0.625 | 0.1882 | 0.283 | 499.83 |

### 8.3 Interpretation

The low-light input has poor similarity to the clean reference, with low PSNR and SSIM. Gamma Correction improves brightness and gives a strong traditional baseline. CLAHE-like enhancement improves local contrast but performs worse than Gamma Correction in this synthetic setting, probably because local contrast enhancement also emphasizes noise and artifacts.

Median denoising alone does not solve the low-light problem because it reduces noise but does not restore brightness. The strongest preliminary result is obtained by combining denoising and enhancement. Denoise -> Gamma achieves the highest PSNR and SSIM among the tested pipelines.

The Gamma/Denoise pair shows little order sensitivity in this experiment, while the CLAHE/Denoise pair is more sensitive. CLAHE -> Denoise performs better than Denoise -> CLAHE, suggesting that local histogram enhancement can create artifacts if it is applied after denoising.

## 9. Proposed Innovation: NOER Protocol

The project adds a small but clear research contribution:

**NOER: Noise-Order Enhancement Robustness Protocol**

NOER asks:

> When noise level increases, how stable is a low-light enhancement pipeline, and does the order of denoising and enhancement matter?

### 9.1 Why NOER Is Useful

Standard LLIE evaluation often reports PSNR, SSIM, LPIPS, and visual results under one dataset condition. NOER adds a focused test for robustness by explicitly varying:

- noise level
- denoise/enhance order
- high-frequency residual amplification

This makes the experiment more than a simple method comparison. It gives the project a research-oriented contribution that can support a short paper.

### 9.2 NOER Components

NOER contains three components:

1. Noise-level sweep:

```text
sigma = 0.000, 0.025, 0.055, 0.085, 0.115
```

2. Order sensitivity test:

```text
Denoise -> CLAHE
CLAHE -> Denoise
Denoise -> Gamma
Gamma -> Denoise
```

3. Robustness metrics:

| Metric | Meaning |
|---|---|
| NRS | PSNR slope across noise levels |
| OSI | Difference between operation orders |
| NAI | Output high-frequency residual error divided by noisy-input residual error |

### 9.3 NOER Preliminary Results

| Method | Mean PSNR | PSNR-noise slope | Mean SSIM | Mean NAI |
|---|---:|---:|---:|---:|
| Noisy low-light input | 8.55 | -1.71 | 0.225 | 1.000 |
| Gamma Correction | 14.24 | -37.13 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | -7.63 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | -12.04 | 0.625 | 0.592 |
| Gamma -> Denoise | 15.50 | -12.04 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 17.68 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 19.40 | 0.569 | 0.892 |

### 9.4 NOER Findings

The preliminary NOER results suggest the following:

- Denoise -> Gamma gives the strongest mean PSNR among the tested baselines.
- Denoise -> Gamma has the lowest mean NAI, suggesting better control of high-frequency residual error.
- Gamma and denoising show very low order sensitivity in this synthetic setting.
- CLAHE and denoising show stronger order sensitivity.
- CLAHE -> Denoise performs better than Denoise -> CLAHE across the tested noise levels.

These findings support the argument that pipeline order should be considered in low-light enhancement experiments.

## 10. Expected Full Experiment

If the project is extended, the next stage should include:

1. Run Gamma Correction, CLAHE, and HVI-CIDNet on the LOL dataset.
2. Add synthetic noise to LOL low-light inputs and repeat the evaluation.
3. Compare direct enhancement, Denoise -> Enhance, and Enhance -> Denoise.
4. Report PSNR, SSIM, LPIPS, runtime, and NOER metrics.
5. Include visual comparison strips for representative images.

This would make the project stronger because it would combine real paired data with the proposed robustness protocol.

## 11. Limitations

The current results are preliminary and synthetic. They should not be presented as final evidence about all low-light enhancement methods. The experiment does not yet include real sensor noise, real paired low-light datasets, or full deep-learning model inference. Gaussian noise is only an approximation of real low-light noise.

The runtime results are also implementation-dependent because the preliminary experiment uses a JavaScript prototype. A fair runtime comparison should use optimized implementations and the same hardware environment.

## 12. Conclusion

This research studies low-light image enhancement as a balance among image quality, noise robustness, and efficiency. Traditional baselines show that brightness recovery alone is not enough, because noise and operation order can strongly influence the output. The proposed NOER protocol adds a clear research contribution by evaluating noise-level robustness and denoise/enhance order sensitivity.

The preliminary results show that Denoise -> Gamma is the strongest tested traditional pipeline in this synthetic benchmark, while CLAHE-based enhancement is more sensitive to operation order. Although the experiment is still preliminary, the structure is suitable for a course research project and can be extended into a small paper by adding real dataset evaluation and modern deep-learning methods.

## References

- HVI-CIDNet: https://arxiv.org/abs/2502.20272
- HVI-CIDNet code: https://github.com/Fediory/HVI-CIDNet
- ReDDiT: https://arxiv.org/abs/2410.12346
- ReDDiT code: https://github.com/lgz-0713/ReDDiT
- EAMamba: https://arxiv.org/abs/2506.22246
- RetinexNet / LOL dataset: https://arxiv.org/abs/1808.04560
- RetinexNet project: https://daooshee.github.io/BMVC2018website/
- LPIPS: https://arxiv.org/abs/1801.03924
- SSIM: https://ieeexplore.ieee.org/document/1284395
