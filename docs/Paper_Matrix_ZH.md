# Paper Matrix

## Topic

**A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods**

中文題目：**高效率低光影像增強與去噪方法比較研究**

## Core Papers and Sources

| Source | Role in this research | Key idea used |
|---|---|---|
| RetinexNet / LOL Dataset, *Deep Retinex Decomposition for Low-Light Enhancement* | Dataset and classical deep-learning LLIE background | Uses paired low-light and normal-light images; separates illumination and reflectance for enhancement. |
| HVI-CIDNet, *HVI: A New Color Space for Low-light Image Enhancement* | Main modern LLIE method | Proposes a color space designed for low-light enhancement and CIDNet to reduce color bias and artifacts. |
| ReDDiT, *Efficient Diffusion as Low Light Enhancer* | High-quality but heavier comparison method | Uses diffusion-based enhancement with efficiency-oriented trajectory refinement/distillation. |
| EAMamba, *Efficient All-Around Vision State Space Model for Image Restoration* | Efficient restoration / denoising direction | Uses Mamba/state-space modeling for efficient image restoration and long-range dependency modeling. |
| CVPR 2025 / ICCV 2025 / NeurIPS 2025 papers-with-code lists | Topic discovery | Confirms that low-light enhancement, denoising, image restoration, and efficient models are active 2025 research directions. |

## Why These Papers Fit Together

The research does not simply repeat one paper. It compares three families of methods:

1. **Traditional enhancement**
   - Gamma Correction
   - CLAHE

2. **Modern low-light enhancement**
   - HVI-CIDNet
   - ReDDiT

3. **Efficient image restoration / denoising**
   - EAMamba or another available denoising model

The gap is that low-light enhancement methods are usually evaluated on brightness and perceptual quality, but real low-light images also contain noise. If a method brightens the image but amplifies noise, the final image may still be poor. Therefore, this research focuses on:

- enhancement quality
- noise robustness
- computational efficiency

## Source Links

- HVI-CIDNet paper: https://arxiv.org/abs/2502.20272
- HVI-CIDNet code: https://github.com/Fediory/HVI-CIDNet
- ReDDiT paper: https://arxiv.org/abs/2410.12346
- ReDDiT project/code: https://github.com/lgz-0713/ReDDiT
- EAMamba paper: https://arxiv.org/abs/2506.22246
- RetinexNet / LOL paper: https://arxiv.org/abs/1808.04560
- RetinexNet project: https://daooshee.github.io/BMVC2018website/
- CVPR 2025 Papers with Code list: https://github.com/amusi/CVPR2026-Papers-with-Code/blob/main/CVPR2025-Papers-with-Code.md
- ICCV 2025 Papers with Code list: https://github.com/amusi/ICCV2025-Papers-with-Code
- NeurIPS 2025 Papers with Code/Data list: https://www.paperdigest.org/2025/11/neurips-2025-papers-with-code-data/
