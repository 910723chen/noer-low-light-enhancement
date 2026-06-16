# NOER Overleaf Package

Main file:

- `IEEE_NOER_Low_Light_Paper.tex`

Recommended Overleaf settings:

- Compiler: `pdfLaTeX`
- Main document: `IEEE_NOER_Low_Light_Paper.tex`

Required folders:

- `results/figures/`
  - qualitative comparison strips used by `\includegraphics`
- `results/data/`
  - CSV files used as reproducibility evidence

Important generated CSV files:

- `basic_results.csv`: per-scene basic experiment metrics
- `method_summary.csv`: average basic experiment summary
- `noer_noise_order_results.csv`: full NOER scene-noise-pipeline results
- `noer_method_noise_summary.csv`: averaged method-by-noise results
- `noer_robustness_summary.csv`: NRS, mean PSNR, mean SSIM, and NAI summary
- `noer_order_sensitivity.csv`: OSI results for operation-order comparison
- `noer_composite_score.csv`: NOER-Score component and final score
- `scene_level_summary.csv`: scene-level best-method analysis
- `score_weight_sensitivity.csv`: NOER-Score weight sensitivity
- `best_method_frequency.csv`: best or tied-best method counts across scene-noise pairs
- `method_uncertainty_summary.csv`: mean, standard deviation, and 95% confidence interval
- `baseline_improvement_summary.csv`: ablation-style improvement over noisy low-light input
- `robustness_auc_summary.csv`: PSNR area-under-curve robustness summary
- `pareto_front_summary.csv`: quality-runtime-NAI Pareto analysis
- `failure_case_summary.csv`: worst and best cases across the NOER sweep

Before submission:

- Replace `Student Author`, `Department / University Name`, and `student@example.com`.
- If a page limit is required, shorten the literature landscape table or move some analysis tables to an appendix.
- The current paper is designed as a medium-to-rich course research paper, not a final peer-reviewed benchmark paper.
