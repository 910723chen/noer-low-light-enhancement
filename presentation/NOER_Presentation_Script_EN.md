# NOER Low-Light Image Enhancement Presentation Script

This script is written for a live English presentation of approximately 10-12 minutes.

## Slide 1: NOER: A Noise-Order Robustness Evaluation Protocol

Good morning everyone. Today I will present my project, NOER, which stands for Noise-Order Enhancement Robustness. The goal is to evaluate low-light image enhancement not only by brightness, but also by noise robustness, operation order, and practical trade-offs.

## Slide 2: Low-light enhancement is not just brightness

The motivation is simple. A dark image usually has weak signal and visible sensor noise. If we only brighten it, the image may look clearer at first, but the noise can become stronger too. So the real problem is a restoration problem: improve visibility while controlling noise and preserving details.

## Slide 3: Research gap and questions

The research gap is that many comparisons focus on output quality after enhancement. In this project, I ask a more specific question: if the input is noisy and dark, should we denoise before enhancement, or enhance before denoising? And how stable is the answer when the noise level changes?

## Slide 4: Where NOER fits in LLIE research

This slide shows the broader research landscape. Retinex-based methods, curve estimation, color-space design, diffusion, and state-space restoration all improve low-light images in different ways. NOER does not compete as a new neural network. Instead, it gives a way to evaluate these methods under noise and operation-order changes.

## Slide 5: NOER protocol: noise and order become measurable

The proposed protocol has four steps. First, create a clean reference and a low-light version. Second, add controlled noise levels. Third, run enhancement and denoising pipelines in different orders. Finally, compute both standard metrics and the new robustness metrics: NRS, OSI, NAI, and a composite NOER score.

## Slide 6: Controlled synthetic benchmark

The benchmark uses four generated scenes. This gives us a clean ground truth, so we can calculate objective metrics. Each scene is darkened, then Gaussian noise is added at five levels. This controlled design is not a replacement for real datasets, but it is useful for isolating the effect of noise and operation order.

## Slide 7: Pipelines compared

The compared methods include enhancement-only baselines and combined pipelines. Gamma correction is a global enhancement method. CLAHE-like enhancement changes local contrast. Median filtering is used as a simple denoising baseline. Then I compare the two possible orders: denoise then enhance, and enhance then denoise.

## Slide 8: Basic result: denoise + gamma wins on quality

The first result is the default-noise comparison. Gamma correction improves the low-light input substantially. But the best PSNR and SSIM come from combining denoising with gamma correction. Median denoising alone is not enough, because it removes noise but does not recover brightness.

## Slide 9: Ablation: quality gain versus noise amplification

This is an ablation-style view. Gamma increases PSNR, but it also increases noise amplification. CLAHE-like enhancement increases NAI even more. Denoise-gamma is better because it improves PSNR and reduces the high-frequency residual error at the same time.

## Slide 10: Noise robustness: PSNR across noise levels

This figure shows why mean quality alone is not enough. Gamma correction starts high when noise is low, but it degrades quickly as noise increases. Denoise-gamma has a higher area under the curve, which means it preserves quality across the whole noise sweep.

## Slide 11: Noise amplification: CLAHE is the risky baseline

NAI measures whether a method increases high-frequency residual errors. CLAHE-like enhancement is consistently above one, so it amplifies local noise. Denoising pipelines are below one, especially denoise-gamma, which means they suppress noise relative to the noisy input.

## Slide 12: Operation order matters for local contrast

Order sensitivity is the most direct evidence for the NOER idea. For gamma correction, the two orders are nearly equivalent in this implementation. But for CLAHE, the order changes PSNR and SSIM clearly. The best order is CLAHE first, then denoising.

## Slide 13: Composite ranking and Pareto trade-off

The composite NOER score combines quality, stability, artifact suppression, and runtime. Denoise-gamma has the highest score. But a Pareto view is also useful: gamma correction remains on the Pareto front because it is much faster, even though it is less robust.

## Slide 14: Failure-case analysis: document scenes are hardest

The failure-case view shows that the document scene is the hardest case for all methods. It has sharp text-like edges and bright paper regions, so brightness and contrast errors are strongly penalized. The street-like scene is usually easier because local illumination and lamp regions benefit from enhancement.

## Slide 15: Conclusion

To conclude, this project does not claim a new state-of-the-art model. Its contribution is an evaluation protocol. The key message is that low-light enhancement should be evaluated as a restoration pipeline. We need to measure not only whether the image gets brighter, but also whether noise is amplified, whether the pipeline is order-sensitive, and whether the result is practical.
