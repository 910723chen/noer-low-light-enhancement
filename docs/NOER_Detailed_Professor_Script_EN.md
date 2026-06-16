# Detailed English Script for Professor Presentation

Topic: NOER: A Noise-Order Robustness Evaluation Protocol for Low-Light Image Enhancement Pipelines

Suggested length: 12-15 minutes

---

## Opening

Good morning Professor. Today I would like to introduce my research project, titled **NOER: A Noise-Order Robustness Evaluation Protocol for Low-Light Image Enhancement Pipelines**.

The main idea of this project is that low-light image enhancement should not be evaluated only by whether the image becomes brighter. In real low-light conditions, images usually contain noise. If we simply increase brightness or contrast, the hidden noise may also become more visible. Therefore, I treat low-light enhancement as a **restoration pipeline**, where brightness recovery, denoising, detail preservation, and computational cost should be considered together.

My contribution is not a new deep learning model. Instead, I propose an evaluation protocol called **NOER**, which stands for **Noise-Order Enhancement Robustness**. The purpose of NOER is to test two important issues: first, whether a method is robust when the noise level increases; and second, whether the order of denoising and enhancement changes the final result.

---

## 1. Research Motivation

The motivation comes from a common problem in low-light image processing. A low-light image is not only dark. It often has low contrast, weak details, color distortion, and sensor noise. Traditional enhancement methods such as Gamma Correction or CLAHE can make the image brighter or increase local contrast. However, they may also amplify noise.

For example, if a dark image contains noise in the shadow regions, after enhancement the noise may become much more obvious. This means that a visually brighter image is not necessarily a better restored image.

So the central question of this project is:

**When an image is both dark and noisy, how should we evaluate the interaction between enhancement and denoising?**

More specifically, I focus on four research questions:

1. Do simple enhancement methods really improve noisy low-light images?
2. Does combining denoising with enhancement improve robustness?
3. Does the operation order matter? In other words, should we denoise before enhancement or enhance before denoising?
4. Which pipeline gives the best trade-off between image quality, noise suppression, robustness, and runtime?

---

## 2. Related Work and Research Gap

In the literature, low-light image enhancement has been studied from many directions.

Retinex-based methods, such as RetinexNet and KinD, separate an image into illumination and reflectance components. The idea is that low-light degradation can be modeled as an illumination problem, while reflectance should preserve the scene content.

Curve-based methods, such as Zero-DCE, estimate enhancement curves without requiring paired training data. These methods are useful because they can be lightweight and practical.

More recent methods, such as HVI-CIDNet, focus on color space design for low-light enhancement. ReDDiT applies diffusion models to low-light enhancement, and EAMamba represents efficient restoration models based on state-space modeling.

These works are strong in terms of enhancement quality, color recovery, or efficiency. However, many evaluations still focus mainly on output quality metrics such as PSNR, SSIM, or perceptual scores. My research gap is that **noise robustness and operation-order sensitivity are not always isolated clearly**.

Therefore, my project asks a more focused evaluation question: if two pipelines have similar visual enhancement, which one is more stable under noise, and which one avoids amplifying noise?

---

## 3. Proposed Method: NOER Protocol

The proposed protocol is called **NOER**, which means **Noise-Order Enhancement Robustness**.

The workflow is simple but systematic.

First, I start with a clean reference image. Then I generate a low-light version by applying nonlinear darkening and channel-dependent attenuation. After that, I add Gaussian noise at multiple noise levels. This gives me controlled noisy low-light inputs.

Next, I apply several enhancement and denoising pipelines. The methods include:

- Low-light input baseline
- Gamma Correction
- CLAHE-like local contrast enhancement
- Median Denoising
- Denoise then Gamma
- Gamma then Denoise
- Denoise then CLAHE
- CLAHE then Denoise

Finally, I compare the output with the clean reference image using several metrics.

The important part is that NOER adds three robustness-oriented metrics on top of PSNR and SSIM.

---

## 4. NOER Metrics

The first metric is **NRS**, or **Noise Robustness Slope**.

NRS measures how quickly PSNR changes when the noise level increases. If the slope is strongly negative, it means the method loses quality quickly as noise becomes stronger. This is important because a method may perform well at low noise but fail when the input becomes noisier.

The second metric is **OSI**, or **Order Sensitivity Index**.

OSI measures the difference between two operation orders. For example, for enhancement operation E and denoising operation D, I compare:

- Denoise then Enhance
- Enhance then Denoise

If the PSNR or SSIM difference between these two orders is large, then the pipeline is order-sensitive.

The third metric is **NAI**, or **Noise Amplification Index**.

NAI estimates whether the output has more high-frequency residual error than the noisy input. If NAI is greater than 1, the method is likely amplifying noise or high-frequency artifacts. If NAI is less than 1, the method is suppressing that residual noise.

I also define a composite **NOER-Score**, which combines:

- Quality term from PSNR and SSIM
- Robustness term from NRS
- Artifact suppression term from NAI
- Efficiency term from runtime

This score is not meant to be a universal metric, but it is useful as a transparent ranking method for this experiment.

---

## 5. Experimental Design

For the experiment, I used four synthetic reference scenes:

1. **Objects**: colored shapes and edges, useful for testing color and edge recovery.
2. **Document**: text-like bars and paper background, useful for testing contrast and readability.
3. **Texture**: sinusoidal and checker-like patterns, useful for testing detail preservation and noise confusion.
4. **Street-like**: buildings, lamps, and dark road areas, useful for testing local dark-region enhancement.

The advantage of synthetic images is that I know the clean ground truth. Therefore, I can compute PSNR and SSIM directly.

The NOER experiment uses five noise levels:

0, 0.025, 0.055, 0.085, and 0.115.

In total, the project reports **172 evaluations**:

- 140 evaluations from the NOER scene-noise-pipeline sweep
- 32 evaluations from the default-noise basic experiment

This gives enough evidence to compare not only average quality, but also robustness across noise levels and scene types.

---

## 6. Main Results

The first result is from the basic experiment.

The low-light input has an average PSNR of about **8.64 dB** and SSIM of **0.243**. Gamma Correction improves PSNR to about **14.42 dB** and SSIM to **0.586**. This shows that simple brightness enhancement is useful.

However, the best quality comes from combining denoising with gamma correction. Both **Denoise then Gamma** and **Gamma then Denoise** reach about **15.66 dB PSNR** and **0.632 SSIM**.

This means that denoising alone is not enough, because it does not recover illumination. But enhancement alone is also not ideal, because it may amplify noise. The best result comes from combining both.

---

## 7. Noise Robustness Result

The noise robustness experiment gives a more detailed view.

Gamma Correction starts with high PSNR when the added noise is low. However, as the noise level increases, its PSNR drops quickly. This is reflected by a strongly negative NRS value.

In contrast, the denoise-gamma pipelines are more stable across the noise sweep. Their normalized PSNR-AUC is about **15.52 dB**, which is higher than Gamma Correction at about **14.23 dB**.

This means the denoise-gamma pipeline does not only win at one noise level. It preserves quality across the entire noise range.

---

## 8. Noise Amplification Result

The Noise Amplification Index shows an important difference between methods.

Gamma Correction has a mean NAI of about **1.19**, which means it slightly increases high-frequency residual error compared with the noisy input.

CLAHE-like enhancement has a much higher mean NAI, about **1.76**. This suggests that CLAHE can strongly amplify local noise and texture artifacts.

On the other hand, Denoise then Gamma has a mean NAI of about **0.59**. This means it suppresses high-frequency residual error instead of amplifying it.

This result supports one of the main claims of the paper: **a brighter image can still be a worse restoration if it amplifies noise**.

---

## 9. Operation-Order Sensitivity

The operation-order analysis is one of the most important parts of this research.

For Gamma Correction and Median Denoising, the two orders are almost equivalent in my implementation. That means:

- Denoise then Gamma
- Gamma then Denoise

produce nearly the same PSNR and SSIM.

However, for CLAHE-like enhancement, the order matters clearly.

Across all tested noise levels, **CLAHE then Denoise** performs better than **Denoise then CLAHE**. The largest OSI-PSNR appears around noise level 0.055, where the order sensitivity reaches about **1.66 dB**.

This shows that local contrast enhancement and denoising are not interchangeable operations. CLAHE expands local contrast, which can make both details and noise stronger. If denoising is applied after CLAHE, it can remove some of those amplified artifacts.

---

## 10. Composite Score and Pareto Analysis

The composite NOER-Score ranks Denoise then Gamma as the best method, with a score of about **0.857**. Gamma then Denoise is very close, about **0.853**. Gamma Correction is third, about **0.659**.

I also performed a weight sensitivity analysis. Even when the score is changed to emphasize quality, robustness, efficiency, or artifact suppression, Denoise then Gamma remains the top-ranked method.

However, the Pareto analysis gives a more practical interpretation.

Denoise then Gamma is Pareto-optimal because it has strong quality and low NAI. Gamma Correction is also Pareto-optimal because it is much faster, even though it is less robust. CLAHE-like enhancement is only Pareto-optimal because it is fast, but its quality and NAI are weaker.

So the practical conclusion is:

- If quality and robustness are the priority, choose a denoise-gamma pipeline.
- If runtime is the strongest constraint, Gamma Correction remains a useful baseline.
- If using CLAHE, apply denoising after CLAHE to reduce local artifacts.

---

## 11. Failure Case Analysis

The failure-case analysis shows that the **document scene** is the hardest case for all methods.

This is because the document scene contains sharp text-like edges and large bright paper regions. Brightness and contrast errors are more obvious in this type of scene, so PSNR becomes lower.

The street-like scene is often the easiest case. It contains local dark regions and lamp-like bright areas, so enhancement methods can improve visibility more effectively.

This is why I report both average metrics and scene-level results. If I only reported the average score, I might hide important scene-specific weaknesses.

---

## 12. Main Contribution

The main contribution of this project is not a new model. Instead, the contribution is an evaluation framework.

NOER turns a practical observation into measurable metrics:

- Enhancement can amplify noise.
- Denoising can change enhancement behavior.
- Operation order can affect the output.
- Runtime and robustness should be considered together.

This makes NOER useful as a lightweight evaluation protocol. In future work, the same protocol can be applied to stronger methods such as HVI-CIDNet, ReDDiT, Zero-DCE, or modern denoising models.

---

## 13. Limitations

There are several limitations.

First, the experiment uses synthetic images. Gaussian noise is easy to control, but it does not fully represent real camera sensor noise.

Second, the compared methods are lightweight baselines, not state-of-the-art deep learning models. This is intentional for reproducibility, but it means the results should be interpreted as a protocol demonstration rather than a final benchmark.

Third, the runtime is measured from my local JavaScript implementation. Therefore, it should not be compared directly with GPU-based deep learning papers.

Finally, the NOER-Score uses designed weights. I included weight sensitivity analysis, but the weights may still need adjustment for different applications.

---

## 14. Future Work

For future work, I would extend this project in several directions.

First, I would test the protocol on real low-light datasets such as LOL or SID.

Second, I would include modern learning-based methods, such as HVI-CIDNet, Zero-DCE, ReDDiT, and modern denoisers.

Third, I would add perceptual metrics such as LPIPS and color fidelity metrics, because PSNR and SSIM cannot fully represent human visual quality.

Finally, I would test different types of noise, such as color noise, spatially varying noise, compression artifacts, and real smartphone sensor noise.

---

## Closing

To conclude, the main message of this project is:

**Low-light image enhancement should be evaluated as a restoration pipeline, not just as a brightness adjustment.**

The NOER protocol provides a structured way to evaluate quality, noise robustness, operation order, noise amplification, and runtime together.

The experimental results show that denoise-gamma pipelines give the best overall quality and robustness, while CLAHE-like enhancement can amplify high-frequency noise and is sensitive to operation order.

Thank you. I would be happy to answer any questions.

---

## Possible Q&A Answers

### Q1. Why did you use synthetic images instead of a real dataset?

I used synthetic images because the clean ground truth is known. This makes it possible to calculate PSNR, SSIM, and NAI directly. The goal of this stage is to demonstrate the evaluation protocol under controlled conditions. Real datasets would be the next step.

### Q2. Is NOER a new enhancement method?

No. NOER is not a new enhancement model. It is an evaluation protocol. It can be used to evaluate traditional methods or modern deep learning methods under noise and operation-order changes.

### Q3. Why does CLAHE amplify noise?

CLAHE increases local contrast. If noise exists in local regions, CLAHE may treat the noise as local detail and increase its visibility. That is why the NAI value for CLAHE-like enhancement is high.

### Q4. Why are Denoise then Gamma and Gamma then Denoise almost identical?

In this implementation, the median denoising and gamma transform interact in a way that produces almost the same result. However, this may not always be true for other denoisers or nonlinear enhancement models. That is why the NOER protocol is useful for testing operation order.

### Q5. What is the most important finding?

The most important finding is that the best-looking or brightest method is not always the best restoration method. A good method should improve visibility while avoiding noise amplification and remaining robust across noise levels.
