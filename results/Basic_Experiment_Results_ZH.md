# Basic Experimental Results

## Scope

This is a **controlled synthetic benchmark**, not a full LOL/HVI-CIDNet experiment yet.

Because the local runtime blocks Python/OpenCV and native canvas binaries, this experiment uses a pure JavaScript implementation. Four clean reference images were generated, then converted into synthetic low-light and noisy low-light inputs. The experiment evaluates traditional baseline pipelines that can run locally:

- Low-light input
- Gamma correction
- CLAHE-like local histogram enhancement
- Median denoise
- Denoise -> Gamma
- Gamma -> Denoise

## Dataset Construction

| Item | Description |
|---|---|
| Reference images | 4 synthetic clean images: objects, document, texture, street-like |
| Low-light input | darkened reference image with mild sensor-like noise and color cast |
| Noisy input | low-light input plus Gaussian noise, sigma = 0.055 |
| Image size | 256 x 256 |

## Average Results

| Method | Input | PSNR ↑ | Global SSIM ↑ | MAE ↓ | Mean luminance | Runtime ms ↓ |
|---|---|---:|---:|---:|---:|---:|
| Low-light input | low-light | 8.64 | 0.243 | 0.3487 | 0.130 | 0.76 |
| Gamma correction | noisy low-light | 14.42 | 0.586 | 0.1645 | 0.401 | 15.69 |
| CLAHE-like | noisy low-light | 12.19 | 0.519 | 0.2109 | 0.289 | 10.25 |
| Median denoise | noisy low-light | 8.60 | 0.232 | 0.3488 | 0.130 | 469.33 |
| Denoise -> Gamma | noisy low-light | 15.66 | 0.632 | 0.1441 | 0.417 | 483.67 |
| Gamma -> Denoise | noisy low-light | 15.66 | 0.632 | 0.1441 | 0.417 | 573.38 |
| Denoise -> CLAHE | noisy low-light | 11.87 | 0.513 | 0.2319 | 0.238 | 555.37 |
| CLAHE -> Denoise | noisy low-light | 13.52 | 0.625 | 0.1882 | 0.283 | 561.66 |

## Key Observations

- Best PSNR in this baseline experiment: **Denoise -> Gamma** with average PSNR **15.66 dB**.
- Fastest method: **Low-light input** with average runtime **0.76 ms/image**.
- Best enhancement/noise pipeline by PSNR among the tested non-deep methods: **Denoise -> Gamma**.
- Gamma correction improves brightness but does not remove noise.
- CLAHE-like enhancement increases local contrast, but it can over-amplify noise and local artifacts.
- Median denoising alone suppresses noise but does not solve low brightness.
- **Denoise -> Gamma** and **Gamma -> Denoise** are numerically identical here because a median filter and a monotonic gamma curve commute in this simplified setting.
- The denoise/enhance order is more visible for local histogram enhancement; compare **Denoise -> CLAHE** and **CLAHE -> Denoise**.

## Visual Comparison Figures

- [Objects comparison](figures/objects_comparison.svg)
- [Document comparison](figures/document_comparison.svg)
- [Texture comparison](figures/texture_comparison.svg)
- [Street-like comparison](figures/street_like_comparison.svg)

## Files

- Raw per-scene results: [data/basic_results.csv](data/basic_results.csv)
- Average method summary: [data/method_summary.csv](data/method_summary.csv)
- JSON results: [data/basic_results.json](data/basic_results.json)
- Generated images: [images/](images/)

## Limitation

These results are useful as **basic preliminary evidence** and presentation material. They should not be presented as final SOTA results. A stronger final experiment should add LOL dataset images and at least one deep-learning model such as HVI-CIDNet.
