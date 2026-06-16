# NOER Low-Light Image Enhancement Project

This repository contains a course research project on low-light image enhancement and denoising pipelines.

The main contribution is **NOER**: a preliminary synthetic protocol for evaluating noise robustness, operation-order sensitivity, high-frequency artifact behavior, and prototype runtime in low-light enhancement pipelines.

## Repository Contents

- `paper/`
  - Final reviewed PDF draft: `NOER_Preliminary_Synthetic_Protocol.pdf`
  - Main LaTeX source: `IEEE_NOER_Low_Light_Paper.tex`
  - Overleaf-ready source package under `paper/overleaf/`
- `scripts/`
  - JavaScript experiment runner for the synthetic benchmark.
- `results/`
  - Synthetic images, processed outputs, comparison strips, CSV tables, and NOER metric results.
- `docs/`
  - Research notes, experiment plan, report drafts, paper matrix, and presentation scripts.
- `presentation/`
  - Presentation deck and English presentation script.

## Project Summary

The project compares simple low-light enhancement and denoising pipelines:

- low-light input
- gamma correction
- CLAHE-like local contrast enhancement
- median denoising
- denoise then gamma
- gamma then denoise
- denoise then CLAHE-like enhancement
- CLAHE-like enhancement then denoise

The evaluation uses four synthetic scene types and five noise levels. It reports PSNR, global SSIM, Noise Robustness Slope (NRS), Order Sensitivity Index (OSI), Noise Amplification Index (NAI), and a composite NOER-Score.

## Key Findings

- Denoise-gamma pipelines produced the strongest objective quality and composite NOER-Score in the synthetic benchmark.
- CLAHE-like enhancement was more sensitive to operation order and tended to amplify high-frequency residual error.
- Runtime values are local JavaScript prototype measurements and should not be treated as hardware-independent benchmarks.
- The conclusions are limited to the controlled synthetic benchmark; real low-light datasets and modern learned LLIE models are future work.

## Reproducibility

The experiment script is designed to run locally with Node.js. Results already included in this repository are sufficient to inspect the paper tables, figures, and metric summaries.

To regenerate the synthetic benchmark results:

```bash
npm run experiment
```

Before final academic submission, replace placeholder author information in the LaTeX/PDF with the correct student, department, course, and contact details required by the instructor.
