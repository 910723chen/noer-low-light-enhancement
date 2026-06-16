# Presentation Script

## Slide 1: Title

Good morning everyone. Today I will present my research topic: **A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods**. The focus of this research is not only to make dark images brighter, but also to evaluate whether the enhanced images preserve details, reduce noise, and remain computationally efficient.

## Slide 2: Motivation

Low-light images are common in night photography, surveillance cameras, mobile photography, and autonomous driving. These images usually suffer from low brightness, low contrast, color shift, and visible noise. A simple brightness adjustment may make the image look brighter, but it can also amplify noise and create unnatural colors. Therefore, low-light enhancement is a practical and challenging image processing problem.

## Slide 3: Research Problem

The main research problem is: how can we improve low-light images while preserving details, reducing noise, and keeping the method efficient? This problem is important because real-world systems often need both good image quality and fast processing speed. A method that looks good but is too slow may not be useful in real applications.

## Slide 4: Related Work

This research compares both traditional and recent learning-based approaches. Traditional methods include Gamma Correction and CLAHE. Gamma Correction is simple and fast, while CLAHE improves local contrast. Recent methods include HVI-CIDNet, which proposes a new color space for low-light enhancement, and ReDDiT, which uses diffusion for low-light enhancement. EAMamba is also relevant because it represents an efficient image restoration direction based on state-space models.

## Slide 5: Research Questions

There are three research questions. First, do deep learning-based methods outperform traditional enhancement methods? Second, for noisy low-light images, should we denoise before enhancement or after enhancement? Third, which method has the best trade-off between image quality, noise robustness, and computational efficiency?

## Slide 6: Dataset

The main dataset for this research is the LOL dataset, which contains paired low-light and normal-light images. This is useful because the normal-light image can serve as the ground truth. In addition, I will create a synthetic noisy version of the low-light images by adding Gaussian noise. This allows us to test whether each method is robust when the input image contains noise.

## Slide 7: Method Comparison

The methods compared in this research include Gamma Correction, CLAHE, HVI-CIDNet, and optionally ReDDiT or an efficient denoising model such as EAMamba. Gamma Correction and CLAHE serve as traditional baselines. HVI-CIDNet is the main modern low-light enhancement method. ReDDiT is useful for discussing diffusion-based enhancement, and EAMamba represents the efficient restoration direction.

## Slide 8: Experiment 1 - Visual Comparison

The first experiment is a visual comparison. For each test image, I will compare the low-light input, the ground truth, and the outputs from different methods. The purpose is to observe brightness, contrast, color naturalness, detail preservation, and noise. This experiment is important because numerical metrics do not always fully explain visual quality.

## Slide 9: Experiment 2 - Quantitative Evaluation

The second experiment is quantitative evaluation. I will use PSNR, SSIM, and LPIPS. PSNR measures pixel-level similarity, SSIM measures structural similarity, and LPIPS measures perceptual similarity. A good method should have higher PSNR and SSIM, and lower LPIPS. These metrics help compare the methods more objectively.

## Slide 10: Experiment 3 - Noise Robustness

The third experiment is the noise robustness test. I will compare three pipelines: direct enhancement, denoise then enhance, and enhance then denoise. This experiment answers an important question: does enhancement amplify noise? If denoising before enhancement gives better results, then the pipeline design matters, not only the enhancement model itself.

## Slide 11: Experiment 4 - Efficiency

The fourth experiment measures efficiency. I will compare runtime per image, FPS, and model size. This is important because a method may produce high-quality images but still be impractical if it is too slow. For real-world applications such as mobile photography or surveillance, efficiency is a key requirement.

## Slide 12: Expected Findings

The expected findings are as follows. Gamma Correction will probably be the fastest but may cause over-exposure or color distortion. CLAHE may improve contrast but can amplify noise. HVI-CIDNet is expected to provide a better balance between brightness, detail, and color. Diffusion-based methods may provide strong visual quality, but they may be slower. For noisy inputs, denoising before enhancement may be more stable than enhancing directly.

## Slide 13: Conclusion

In conclusion, this research studies low-light enhancement as a balance problem. The best method is not simply the method that makes the image brightest. A good method should improve visibility, preserve details, avoid noise amplification, and run efficiently. By comparing traditional methods, modern low-light enhancement models, and efficient restoration models, this research provides a clear framework for evaluating real-world low-light image restoration.
