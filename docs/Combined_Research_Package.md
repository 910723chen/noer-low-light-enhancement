# Combined Research Package

Topic: A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods

Generated: 2026-06-01 13:55:54 +08:00

## Included Files

- README.md
- Paper_Matrix_ZH.md
- Research_Report_ZH.md
- Experiment_Plan_ZH.md
- results\Basic_Experiment_Results_ZH.md
- results\innovation\NOER_Protocol_Results_ZH.md
- Mini_Paper_Draft_ZH.md
- Presentation_Outline_EN.md
- Presentation_Script_EN.md
- Basic_Results_Slide_Addon_EN.md
- NOER_Contribution_Slides_EN.md

---

<!-- Source: README.md -->

# README.md

# Low-Light Image Restoration Research Package

This folder contains a complete research draft for the topic:

**A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods**

Files:

- `Research_Report_ZH.md`: Chinese research report draft.
- `Experiment_Plan_ZH.md`: Concrete experiment design and evaluation plan.
- `Presentation_Outline_EN.md`: English slide outline.
- `Presentation_Script_EN.md`: English presentation script.
- `Paper_Matrix_ZH.md`: Source paper matrix and how each paper is used.
- `results/Basic_Experiment_Results_ZH.md`: Basic local experiment results.
- `results/innovation/NOER_Protocol_Results_ZH.md`: Proposed noise/order robustness protocol and results.
- `Basic_Results_Slide_Addon_EN.md`: English slide add-on for the preliminary results.
- `NOER_Contribution_Slides_EN.md`: English slide add-on for the proposed innovation.
- `Mini_Paper_Draft_ZH.md`: Small-paper-style draft based on the proposed NOER protocol.
- `scripts/run_basic_experiments.mjs`: Reproducible pure-JavaScript experiment script.

Recommended use:

1. Read `Research_Report_ZH.md` first.
2. Use `Experiment_Plan_ZH.md` to run or explain the experiment design.
3. Build slides from `Presentation_Outline_EN.md`.
4. Practice with `Presentation_Script_EN.md`.
5. Use `results/Basic_Experiment_Results_ZH.md` and `Basic_Results_Slide_Addon_EN.md` when adding experiment-result slides.
6. Use `Mini_Paper_Draft_ZH.md` if the goal is a short research paper.

---

<!-- Source: Paper_Matrix_ZH.md -->

# Paper_Matrix_ZH.md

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

---

<!-- Source: Research_Report_ZH.md -->

# Research_Report_ZH.md

# 高效率低光影像增強與去噪方法比較研究

## Title

**A Comparative Study of Efficient Low-Light Image Enhancement and Denoising Methods**

中文題目：**高效率低光影像增強與去噪方法比較研究**

## Abstract

低光影像常見於夜間攝影、監視器、手機拍攝、醫學影像與自動駕駛場景。這類影像通常同時具有亮度不足、對比度低、顏色偏移與雜訊明顯等問題。傳統方法如 Gamma Correction 和 CLAHE 可以快速提升亮度或對比，但容易造成過曝、色彩失真或 noise amplification。近年的深度學習方法，例如 HVI-CIDNet、ReDDiT 與 Mamba-based restoration model，嘗試在視覺品質與計算效率之間取得平衡。

本研究提出一個比較式實驗框架，分析傳統方法與現代深度學習方法在低光影像增強與去噪任務上的表現。研究重點不是單純讓影像變亮，而是評估方法是否能同時提升亮度、保留細節、降低雜訊，並維持合理的 runtime。實驗將使用 paired low-light dataset，例如 LOL dataset，並加入 synthetic noisy low-light setting 來測試 noise robustness。評估指標包括 PSNR、SSIM、LPIPS、runtime、model size，以及 visual comparison。

## 1. Research Motivation

低光影像增強不是單純把 pixel value 變大。若只提高亮度，原本隱藏在暗區中的雜訊也可能一起被放大，造成畫面顆粒感、色彩偏移與細節模糊。因此，一個好的低光影像增強方法應該同時滿足：

- 提升暗部可見度
- 保留邊緣與紋理細節
- 避免過曝與 color shift
- 抑制或至少不放大 noise
- 在實際應用中有可接受的計算時間

這使得 low-light enhancement 和 denoising 不能完全分開看。真實場景中的低光影像通常本身就有 sensor noise，而 enhancement 可能進一步放大 noise。本研究因此關注 enhancement、denoising 和 efficiency 三者的 trade-off。

## 2. Background

### 2.1 Low-Light Image Enhancement

Low-light image enhancement, usually abbreviated as LLIE, aims to recover a visually clear normal-light image from a dark input image. 傳統方法會調整亮度或對比，例如 Gamma Correction 和 CLAHE。深度學習方法則會學習 low-light image 和 normal-light target 之間的 mapping。

### 2.2 Denoising in Low-Light Images

低光環境下，camera sensor 接收到的光量較少，signal-to-noise ratio 變低，因此 noise 更明顯。若 enhancement 方法沒有處理 noise，影像變亮後雜訊也會更清楚。這就是本研究需要加入 noise robustness test 的原因。

### 2.3 Efficiency

影像增強若要用在手機、監視器或即時系統，不能只看畫質，也要看速度。Diffusion-based 方法可能有很好的視覺效果，但 iterative sampling 可能較慢。Mamba/state-space model 則是近年用於 image restoration 的高效率方向之一。

## 3. Related Work

### 3.1 RetinexNet and LOL Dataset

RetinexNet 的研究基於 Retinex theory，將影像分解為 reflectance 和 illumination，並使用 paired low-light / normal-light images 建立 LOL dataset。這篇工作適合本研究作為 dataset 和 low-light enhancement background，因為 paired dataset 可以計算 PSNR 和 SSIM。

### 3.2 HVI-CIDNet

HVI-CIDNet 提出一個新的低光影像增強 color space，試圖改善 sRGB space 中的 color bias 以及 HSV space 在低光下可能出現的 red artifacts。這篇工作適合本研究作為主要 modern LLIE method，因為它直接針對 low-light enhancement，而且有公開 code。

### 3.3 ReDDiT

ReDDiT 將 diffusion model 應用於低光影像增強，並針對效率問題提出 refinement/distillation 思路。這篇工作適合作為高品質但可能較重的 comparison method，用來討論 diffusion-based method 的 quality-efficiency trade-off。

### 3.4 EAMamba

EAMamba 是一個 efficient all-around vision state-space model，用於 image restoration。它的價值在於討論 efficient restoration model 如何以較低計算成本建模 long-range dependency。本研究可將它放在 efficient denoising/restoration direction，用來對比 diffusion method 與傳統 enhancement 方法。

## 4. Research Gap

目前許多 low-light enhancement paper 主要強調 brightness、color fidelity 或 perceptual quality，但真實低光影像通常伴隨 noise。若只比較 enhanced output，而不測試 noisy low-light input，可能無法反映實際使用情境。

因此，本研究的 gap 是：

> Existing LLIE comparisons often focus on enhancement quality, but less directly compare enhancement quality, noise robustness, and computational efficiency under the same experimental structure.

## 5. Research Questions

**RQ1:** Deep learning-based low-light enhancement 是否比傳統方法更能提升影像品質？

**RQ2:** 對 noisy low-light image，應該先 denoise 再 enhance，還是先 enhance 再 denoise？

**RQ3:** 哪種方法在 image quality、noise robustness 和 runtime 之間有最好的 trade-off？

## 6. Hypotheses

**H1:** HVI-CIDNet 會比 Gamma Correction 和 CLAHE 有更好的 PSNR、SSIM 和主觀視覺品質。

**H2:** CLAHE 雖然可以提升 local contrast，但在 noisy low-light image 上可能放大 noise。

**H3:** Diffusion-based method 可能有較佳 perceptual quality，但 runtime 較高。

**H4:** 對 noisy low-light image，先 denoise 再 enhance 可能比直接 enhance 更穩定。

## 7. Methodology

### 7.1 Methods Compared

本研究比較四類方法：

| Type | Method | Purpose |
|---|---|---|
| Traditional | Gamma Correction | Simple brightness baseline |
| Traditional | CLAHE | Contrast enhancement baseline |
| Deep LLIE | HVI-CIDNet | Main modern low-light enhancement model |
| Optional deep model | ReDDiT | Diffusion-based quality-efficiency comparison |
| Optional restoration model | EAMamba or another denoiser | Denoising / restoration comparison |

如果時間有限，最小可完成版本是：

```text
Gamma Correction
CLAHE
HVI-CIDNet
```

### 7.2 Dataset

主要使用 paired low-light dataset，例如 LOL dataset。paired data 的好處是有 normal-light ground truth，可以計算 full-reference metrics。

額外建立 synthetic noisy setting：

```text
Noisy low-light image = low-light image + Gaussian noise
```

可加入不同 noise level：

```text
sigma = 10, 25, 50
```

### 7.3 Experimental Pipelines

**Pipeline A: Direct enhancement**

```text
Low-light image -> Enhancement method -> Enhanced output
```

**Pipeline B: Noisy input direct enhancement**

```text
Low-light image + noise -> Enhancement method -> Output
```

**Pipeline C: Denoise then enhance**

```text
Low-light image + noise -> Denoising -> Enhancement -> Output
```

**Pipeline D: Enhance then denoise**

```text
Low-light image + noise -> Enhancement -> Denoising -> Output
```

### 7.4 Evaluation Metrics

| Metric | Direction | Meaning |
|---|---:|---|
| PSNR | Higher is better | Pixel-level similarity to ground truth |
| SSIM | Higher is better | Structural similarity |
| LPIPS | Lower is better | Perceptual distance |
| Runtime | Lower is better | Processing time per image |
| Model size | Lower is better | Deployment cost |
| Visual comparison | Qualitative | Brightness, color, detail, noise |

## 8. Expected Results

預期結果如下：

- Gamma Correction 最快，但容易過曝或顏色不自然。
- CLAHE 可以提升 local contrast，但可能放大 noise。
- HVI-CIDNet 可能在 brightness、color 和 detail preservation 上比較穩定。
- ReDDiT 可能在 perceptual quality 上較強，但 runtime 可能較慢。
- Denoise first then enhance 可能在 noisy low-light image 中更穩定。

## 9. Discussion Plan

結果分析不只排名方法，而是回答：

1. 哪一種方法最適合一般低光影像？
2. 哪一種方法最容易放大 noise？
3. 哪一種方法最適合 real-time 或 mobile device？
4. 如果只能選一個 pipeline，denoise 應該放在 enhancement 前還是後？

## 10. Expected Contribution

本研究的貢獻是提供一個清楚、可重現、程度適中的 comparison framework，將 low-light enhancement、denoising 和 efficiency 放在同一個實驗架構中比較。這比單純介紹一篇 paper 更像 research，因為它有 research questions、baseline、experimental variables、metrics 和 discussion。

## 11. Limitations

- 若沒有足夠 GPU，ReDDiT 或大型 deep model 可能只能引用論文結果或做少量 image demo。
- Synthetic Gaussian noise 不完全等於真實 sensor noise。
- 不同方法的 pretrained model 可能使用不同 training data，因此結果需要小心解讀。
- 若 dataset 只用 LOL，結論可能不一定能 generalize 到所有真實低光場景。

## 12. Conclusion

本研究將低光影像增強視為一個 balance problem：不是只讓影像變亮，而是要同時處理 visibility、noise、detail preservation 和 efficiency。透過比較 Gamma Correction、CLAHE、HVI-CIDNet、ReDDiT 和 efficient restoration model，本研究可以回答在不同條件下哪種方法最實用，以及 denoising 在 low-light enhancement pipeline 中應該扮演什麼角色。

## 13. Basic Preliminary Experiment Results

本研究已先完成一組本機可重現的基礎實驗。由於目前本機的 Python/OpenCV 與 native canvas runtime 被 Windows application control policy 阻擋，因此這一版採用 **pure JavaScript controlled synthetic benchmark**。這不是完整 LOL dataset 或 HVI-CIDNet 實驗，而是用來提供初步量化結果與簡報素材。

### 13.1 Experimental Setup

本實驗產生 4 張 synthetic clean reference images，分別模擬：

- objects scene
- document scene
- texture scene
- street-like low-light scene

每張 reference image 先轉換成 low-light image，再加入 Gaussian noise 形成 noisy low-light input。影像大小為 256 x 256。比較方法如下：

| Method | Input |
|---|---|
| Low-light input | low-light |
| Gamma Correction | noisy low-light |
| CLAHE-like | noisy low-light |
| Median Denoise | noisy low-light |
| Denoise -> Gamma | noisy low-light |
| Gamma -> Denoise | noisy low-light |
| Denoise -> CLAHE | noisy low-light |
| CLAHE -> Denoise | noisy low-light |

### 13.2 Average Quantitative Results

| Method | PSNR ↑ | Global SSIM ↑ | MAE ↓ | Mean luminance | Runtime ms ↓ |
|---|---:|---:|---:|---:|---:|
| Low-light input | 8.64 | 0.243 | 0.3487 | 0.130 | 0.53 |
| Gamma Correction | 14.42 | 0.586 | 0.1645 | 0.401 | 14.86 |
| CLAHE-like | 12.19 | 0.519 | 0.2109 | 0.289 | 9.06 |
| Median Denoise | 8.60 | 0.232 | 0.3488 | 0.130 | 430.84 |
| Denoise -> Gamma | 15.66 | 0.632 | 0.1441 | 0.417 | 435.17 |
| Gamma -> Denoise | 15.66 | 0.632 | 0.1441 | 0.417 | 525.93 |
| Denoise -> CLAHE | 11.87 | 0.513 | 0.2319 | 0.238 | 514.44 |
| CLAHE -> Denoise | 13.52 | 0.625 | 0.1882 | 0.283 | 499.83 |

### 13.3 Interpretation

這組基礎結果支持幾個初步觀察：

1. **單純 low-light input 明顯不足。**  
   Low-light input 的平均 PSNR 只有 8.64 dB，Global SSIM 為 0.243，表示影像與 clean reference 差距很大。

2. **Gamma Correction 是有效的簡單 baseline。**  
   Gamma Correction 將平均 PSNR 提升到 14.42 dB，Global SSIM 提升到 0.586，代表簡單亮度校正確實可以恢復部分可見度。

3. **CLAHE-like 方法提升 local contrast，但 noise/artifact 風險較高。**  
   CLAHE-like 的平均 PSNR 為 12.19 dB，低於 Gamma Correction。視覺上它會讓局部對比更強，但也容易把 noise 和局部 artifact 放大。

4. **Median denoise 單獨使用不夠。**  
   Median Denoise 可以壓低部分 noise，但它沒有解決低亮度問題，因此 PSNR 幾乎沒有改善。

5. **Denoise + enhance pipeline 比單一步驟更穩。**  
   Denoise -> Gamma 達到最高平均 PSNR 15.66 dB 和 Global SSIM 0.632。這支持研究假設：低光影像若含 noise，先處理 noise 再增強亮度可能更穩定。

6. **Gamma 前後順序在此簡化設定下相同，但 CLAHE 順序不同。**  
   Median filter 和 monotonic gamma curve 在本實作中會產生相同數值結果，因此 Denoise -> Gamma 和 Gamma -> Denoise 的 PSNR/SSIM 一樣。相對地，CLAHE 是 local histogram operation，前後順序會影響結果；本實驗中 CLAHE -> Denoise 優於 Denoise -> CLAHE。

### 13.4 Practical Meaning

這些結果可以作為 presentation 中的 preliminary experiment：

- Gamma Correction 是簡單、快速、有效的 baseline。
- CLAHE 不是一定比較好，因為它可能放大 noise。
- Denoising 不能單獨解決低光問題，但和 enhancement 結合後效果較好。
- 最終研究仍需要加入 real paired dataset，例如 LOL dataset，以及至少一個 deep-learning method，例如 HVI-CIDNet，才能形成完整結論。

完整結果與圖像輸出位於：

```text
Low_Light_Image_Restoration_Research/results/
```

## 14. Proposed Innovation: NOER Protocol

為了讓本研究不只是一般 baseline comparison，本研究新增一個可寫成小論文 contribution 的實驗方法：

**NOER: Noise-Order Enhancement Robustness Protocol**

NOER 的核心問題是：

> 在 noise level 逐漸增加時，low-light enhancement 的結果是否會受到 denoising/enhancement 順序影響？

### 14.1 Why This Is a Contribution

一般 low-light enhancement 實驗常見做法是固定一組 noisy input，然後比較方法輸出的 PSNR、SSIM 或 visual quality。這樣可以知道「哪個方法比較好」，但無法回答：

- noise level 改變時，方法是否穩定？
- 先 denoise 再 enhance 和先 enhance 再 denoise 是否不同？
- 方法是否在提升亮度時放大 high-frequency noise？

NOER 將這些問題變成可量化的 experimental protocol，因此可以作為小論文的創新點。

### 14.2 NOER Components

NOER 包含三個部分：

1. **Noise-level sweep**  
   不只測一個 noise level，而是測多個 Gaussian noise sigma：

   ```text
   sigma = 0.000, 0.025, 0.055, 0.085, 0.115
   ```

2. **Order sensitivity test**  
   比較 operation order：

   ```text
   Denoise -> CLAHE
   CLAHE -> Denoise
   Denoise -> Gamma
   Gamma -> Denoise
   ```

3. **Robustness metrics**  
   除了 PSNR 和 SSIM，加入三個分析指標：

   | Metric | Meaning |
   |---|---|
   | NRS: Noise Robustness Slope | PSNR 隨 noise sigma 增加的變化斜率 |
   | OSI: Order Sensitivity Index | 不同 operation order 之間的 PSNR/SSIM 差距 |
   | NAI: Noise Amplification Index | output residual high-frequency error / noisy input residual high-frequency error |

### 14.3 NOER Preliminary Results

| Method | Mean PSNR ↑ | PSNR-noise slope | Mean SSIM ↑ | Mean NAI ↓ |
|---|---:|---:|---:|---:|
| Noisy low-light input | 8.55 | -1.71 | 0.225 | 1.000 |
| Gamma Correction | 14.24 | -37.13 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | -7.63 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | -12.04 | 0.625 | 0.592 |
| Gamma -> Denoise | 15.50 | -12.04 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 17.68 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 19.40 | 0.569 | 0.892 |

### 14.4 NOER Findings

NOER 的初步結果顯示：

- **Denoise -> Gamma** 在不同 noise level 下有最高 mean PSNR，達到 15.50 dB。
- **Denoise -> Gamma** 也有最低 NAI，平均為 0.592，代表它在此 synthetic benchmark 中最不容易放大 high-frequency residual noise。
- **Gamma/Denoise pair 幾乎沒有 order sensitivity**，因為 gamma 是 monotonic point operation，而 median filter 在此簡化設定下與 gamma 前後順序產生相同數值結果。
- **CLAHE/Denoise pair 有明顯 order sensitivity**。在所有 noise levels 中，CLAHE -> Denoise 的 PSNR 都高於 Denoise -> CLAHE。
- 這代表 local histogram-based enhancement 的位置會影響結果，因此 research 不應只比較 method，而應該比較 pipeline order。

注意：positive PSNR-noise slope 不能直接解讀為真實世界越吵越好。在 synthetic low-light setting 中，noise 可能先提高暗部 pixel value，再影響 histogram mapping，所以 slope 應被視為 sensitivity 指標，而不是單純越大越好。

### 14.5 Small-Paper Contribution Statement

本研究可以主張的 contribution 是：

> We propose NOER, a noise-level and operation-order-aware evaluation protocol for low-light enhancement pipelines. Instead of evaluating enhancement methods under a single noisy condition, NOER measures robustness across noise levels and quantifies whether denoising should be placed before or after enhancement.

這個 contribution 不需要訓練大型模型，也可以形成一篇小論文，因為它提供了新的實驗問題、可重現 protocol、可計算指標與初步結果。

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

---

<!-- Source: Experiment_Plan_ZH.md -->

# Experiment_Plan_ZH.md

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

---

<!-- Source: results\Basic_Experiment_Results_ZH.md -->

# results\Basic_Experiment_Results_ZH.md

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

---

<!-- Source: results\innovation\NOER_Protocol_Results_ZH.md -->

# results\innovation\NOER_Protocol_Results_ZH.md

# NOER Protocol Results

## Proposed Innovation

This project adds a small-paper-style experimental protocol named **NOER: Noise-Order Enhancement Robustness**.

Most basic low-light enhancement comparisons ask only whether a method improves image quality. NOER asks a more specific research question:

> Under increasing noise, how sensitive is a low-light enhancement method to the order of denoising and enhancement?

## What NOER Adds

NOER has three parts:

1. **Noise-level sweep**  
   Evaluate every method under several Gaussian noise levels instead of one fixed noisy input.

2. **Order sensitivity test**  
   Compare paired pipelines such as:
   - Denoise -> CLAHE
   - CLAHE -> Denoise

3. **Additional robustness metrics**  
- **Noise Robustness Slope (NRS):** slope of PSNR as noise sigma increases. A less negative slope is more stable.
   - **Order Sensitivity Index (OSI):** absolute PSNR/SSIM difference between two operation orders.
   - **Noise Amplification Index (NAI):** high-frequency residual error after processing divided by high-frequency residual error of the noisy input. Lower is better; values above 1 indicate amplification.

## Noise Sweep Setup

| Setting | Value |
|---|---|
| Scenes | 4 synthetic reference images |
| Noise levels | 0.000, 0.025, 0.055, 0.085, 0.115 |
| Compared methods | Noisy input, Gamma, CLAHE-like, Denoise -> Gamma, Gamma -> Denoise, Denoise -> CLAHE, CLAHE -> Denoise |

## Robustness Summary

| Method | Mean PSNR ↑ | PSNR-noise slope ↑ | Mean SSIM ↑ | Mean NAI ↓ |
|---|---:|---:|---:|---:|
| Noisy low-light input | 8.55 | -1.71 | 0.225 | 1.000 |
| Gamma correction | 14.24 | -37.13 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | -7.63 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | -12.04 | 0.625 | 0.592 |
| Gamma -> Denoise | 15.50 | -12.04 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 17.68 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 19.40 | 0.569 | 0.892 |

## CLAHE Order Sensitivity

| Noise sigma | OSI-PSNR | OSI-SSIM | Better order |
|---:|---:|---:|---|
| 0.000 | 0.72 | 0.046 | CLAHE -> Denoise |
| 0.025 | 1.36 | 0.084 | CLAHE -> Denoise |
| 0.055 | 1.66 | 0.111 | CLAHE -> Denoise |
| 0.085 | 1.37 | 0.103 | CLAHE -> Denoise |
| 0.115 | 0.99 | 0.082 | CLAHE -> Denoise |

## Key Findings

- Best mean PSNR across noise levels: **Denoise -> Gamma**.
- Lowest mean Noise Amplification Index: **Denoise -> Gamma**.
- Gamma and median denoising are order-insensitive in this simplified setup because gamma is a monotonic point operation.
- CLAHE is order-sensitive because it is a local histogram operation. Applying denoising after CLAHE generally performed better than denoising before CLAHE in this synthetic benchmark.
- This supports the idea that evaluation should include operation-order sensitivity, not only final PSNR under one noise level.

Note: A positive PSNR-noise slope should be interpreted carefully. In a synthetic low-light setting, added Gaussian noise can sometimes brighten dark pixels before local histogram mapping, so the slope measures sensitivity rather than guaranteed real-world robustness.

## Figures

- [PSNR noise curve](noer_psnr_noise_curve.svg)
- [Noise amplification curve](noer_nai_noise_curve.svg)

## Files

- [NOER per-scene results](../data/noer_noise_order_results.csv)
- [NOER method/noise summary](../data/noer_method_noise_summary.csv)
- [NOER robustness summary](../data/noer_robustness_summary.csv)
- [NOER order sensitivity](../data/noer_order_sensitivity.csv)

---

<!-- Source: Mini_Paper_Draft_ZH.md -->

# Mini_Paper_Draft_ZH.md

# NOER: 低光影像增強中雜訊強度與操作順序敏感度之初步研究

## Abstract

低光影像增強常被視為將暗影像轉換成正常亮度影像的問題，但真實低光影像通常伴隨不同程度的 sensor noise。若 enhancement 方法只提高亮度，可能同時放大雜訊。此外，denoising 與 enhancement 的操作順序也可能影響最終結果。本文提出一個輕量化評估 protocol，稱為 **NOER: Noise-Order Enhancement Robustness**，用於分析 low-light enhancement pipeline 在不同 noise level 下的品質變化與操作順序敏感度。NOER 包含 noise-level sweep、order sensitivity test，以及三個額外指標：Noise Robustness Slope、Order Sensitivity Index、Noise Amplification Index。初步 synthetic benchmark 結果顯示，Denoise -> Gamma 在平均 PSNR、Global SSIM 與 noise amplification control 上表現最好；而 CLAHE-based pipeline 對操作順序較敏感，CLAHE -> Denoise 優於 Denoise -> CLAHE。此結果說明 low-light enhancement 的評估不應只比較單一方法輸出，也應分析 noise level 與 pipeline order。

## 1. Introduction

低光影像常見於夜間攝影、監視器、手機拍攝與自動駕駛等場景。這類影像通常具有亮度不足、對比低、色彩偏移與雜訊明顯等問題。因此，low-light image enhancement 不只是將影像變亮，而是要同時處理 visibility、detail preservation、color fidelity 與 noise robustness。

過去許多實驗會在固定 dataset 或固定 noise condition 下比較不同方法的 PSNR、SSIM 或 perceptual quality。然而，真實低光影像的 noise level 會變動，而且 enhancement 和 denoising 的操作順序也可能改變結果。例如，CLAHE 會依據 local histogram 調整對比，若它先作用於 noisy image，可能會放大局部 noise；若先 denoise，再做 CLAHE，則可能得到不同的 histogram mapping。

本文因此提出 NOER protocol，用來評估低光影像增強 pipeline 在不同 noise levels 與不同 operation orders 下的穩定性。

## 2. Research Questions

本文聚焦三個問題：

1. 在 noise level 增加時，baseline enhancement method 的品質下降是否一致？
2. Denoising 與 enhancement 的操作順序是否會影響結果？
3. 是否可以用輕量化指標量化 noise amplification 與 order sensitivity？

## 3. Proposed Method: NOER Protocol

NOER 不是一個新模型，而是一個 evaluation protocol。

### 3.1 Noise-Level Sweep

對每張 low-light image 加入不同 Gaussian noise：

```text
sigma = 0.000, 0.025, 0.055, 0.085, 0.115
```

然後對每個 noise level 跑相同 pipeline。

### 3.2 Order Sensitivity Test

NOER 比較不同 operation order：

```text
Denoise -> Gamma
Gamma -> Denoise
Denoise -> CLAHE
CLAHE -> Denoise
```

這可以回答 denoising 應該放在 enhancement 前還是後。

### 3.3 Metrics

| Metric | Definition | Interpretation |
|---|---|---|
| NRS | PSNR 對 noise sigma 的線性斜率 | 代表品質對 noise 的敏感度 |
| OSI | 兩種 operation order 的 PSNR/SSIM 差距 | 越大代表順序越重要 |
| NAI | output residual high-frequency error / noisy input residual high-frequency error | >1 表示可能放大 high-frequency error |

## 4. Experimental Setup

本研究先使用 controlled synthetic benchmark。產生 4 張 clean reference images，分別模擬 objects、document、texture、street-like scene。接著將 reference image 轉成 low-light image，並加入不同程度 Gaussian noise。

比較方法包括：

- Noisy low-light input
- Gamma Correction
- CLAHE-like enhancement
- Denoise -> Gamma
- Gamma -> Denoise
- Denoise -> CLAHE
- CLAHE -> Denoise

評估指標包括 PSNR、Global SSIM、MAE、NAI 和 runtime。

## 5. Results

### 5.1 Robustness Summary

| Method | Mean PSNR ↑ | PSNR-noise slope | Mean SSIM ↑ | Mean NAI ↓ |
|---|---:|---:|---:|---:|
| Noisy low-light input | 8.55 | -1.71 | 0.225 | 1.000 |
| Gamma Correction | 14.24 | -37.13 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | -7.63 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | -12.04 | 0.625 | 0.592 |
| Gamma -> Denoise | 15.50 | -12.04 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 17.68 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 19.40 | 0.569 | 0.892 |

### 5.2 Order Sensitivity

| Noise sigma | CLAHE OSI-PSNR | CLAHE OSI-SSIM | Better order |
|---:|---:|---:|---|
| 0.000 | 0.72 | 0.046 | CLAHE -> Denoise |
| 0.025 | 1.36 | 0.084 | CLAHE -> Denoise |
| 0.055 | 1.66 | 0.111 | CLAHE -> Denoise |
| 0.085 | 1.37 | 0.103 | CLAHE -> Denoise |
| 0.115 | 0.99 | 0.082 | CLAHE -> Denoise |

## 6. Discussion

初步結果顯示，Denoise -> Gamma 在 synthetic benchmark 中達到最高 mean PSNR 和 lowest mean NAI。這代表它不只改善亮度，也較不容易放大 high-frequency residual error。Gamma -> Denoise 和 Denoise -> Gamma 在本實驗中結果相同，原因是 gamma correction 是 monotonic point operation，而 median filter 在此簡化設定下與 gamma 前後順序產生等價效果。

相對地，CLAHE-based pipeline 有明顯 order sensitivity。CLAHE -> Denoise 在所有 noise levels 上都優於 Denoise -> CLAHE。這可能是因為 CLAHE 先強化 local contrast，再由 denoising 移除被放大的局部雜訊；若先 denoise，CLAHE 仍可能重新強化殘留局部變化。

這個結果支持本文主張：low-light enhancement research 應該評估 pipeline order，而不是只比較單一 enhancement method。

## 7. Limitations

本研究目前仍是 preliminary synthetic benchmark，不是完整 real-world dataset 實驗。Synthetic Gaussian noise 不能完全代表真實 sensor noise。NAI 也只是 high-frequency residual 的簡化估計。未來需要加入 LOL dataset、真實 noisy low-light images，以及 HVI-CIDNet、ReDDiT 等 deep-learning models。

## 8. Conclusion

本文提出 NOER protocol，用於分析 low-light enhancement pipeline 在不同 noise levels 和 operation orders 下的穩定性。初步結果顯示，Denoise -> Gamma 是最穩定的 traditional baseline，而 CLAHE-based pipeline 對 denoise/enhance order 更敏感。NOER 可以作為後續比較 deep-learning low-light enhancement models 的輕量化 evaluation framework。

## References

- HVI-CIDNet: https://arxiv.org/abs/2502.20272
- ReDDiT: https://arxiv.org/abs/2410.12346
- EAMamba: https://arxiv.org/abs/2506.22246
- RetinexNet / LOL dataset: https://arxiv.org/abs/1808.04560

---

<!-- Source: Presentation_Outline_EN.md -->

# Presentation_Outline_EN.md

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

---

<!-- Source: Presentation_Script_EN.md -->

# Presentation_Script_EN.md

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

---

<!-- Source: Basic_Results_Slide_Addon_EN.md -->

# Basic_Results_Slide_Addon_EN.md

# Basic Results Slide Add-On

Use these 3 slides after the original methodology slides.

## Slide A: Basic Experiment Setup

**Title:** Preliminary Baseline Experiment

Key points:

- Four controlled synthetic reference images were generated.
- Each image was converted into a low-light version and a noisy low-light version.
- Tested methods: Gamma Correction, CLAHE-like enhancement, Median Denoise, and denoise/enhance pipelines.
- Metrics: PSNR, Global SSIM, MAE, mean luminance, and runtime.

Speaker script:

> Before running large deep-learning models, I first built a small controlled baseline experiment. I generated four clean reference images, then created synthetic low-light and noisy low-light inputs. This allows us to calculate PSNR and SSIM because the clean reference is known. The goal is not to claim state-of-the-art performance, but to understand the basic behavior of traditional enhancement and denoising pipelines.

## Slide B: Average Quantitative Results

**Title:** Denoise plus enhancement gives the best baseline result

| Method | PSNR ↑ | Global SSIM ↑ | Runtime ms ↓ |
|---|---:|---:|---:|
| Low-light input | 8.64 | 0.243 | 0.53 |
| Gamma Correction | 14.42 | 0.586 | 14.86 |
| CLAHE-like | 12.19 | 0.519 | 9.06 |
| Median Denoise | 8.60 | 0.232 | 430.84 |
| Denoise -> Gamma | 15.66 | 0.632 | 435.17 |
| CLAHE -> Denoise | 13.52 | 0.625 | 499.83 |

Speaker script:

> The low-light input has very low PSNR and SSIM, which confirms that the synthetic degradation is severe. Gamma correction gives a strong improvement and is a useful baseline. CLAHE improves local contrast, but its PSNR is lower, suggesting that it may amplify noise or local artifacts. The best result in this baseline experiment is Denoise followed by Gamma Correction, with an average PSNR of 15.66 dB and Global SSIM of 0.632.

## Slide C: Interpretation

**Title:** Enhancement is useful, but noise changes the conclusion

Key points:

- Gamma Correction is simple and effective.
- CLAHE can increase local contrast, but may amplify noise.
- Median denoising alone does not solve low brightness.
- Denoising plus enhancement is more stable than a single step.
- These are preliminary synthetic results; the next step is LOL dataset plus HVI-CIDNet.

Speaker script:

> The main lesson is that low-light enhancement cannot be evaluated only by brightness. A method can make an image brighter but also amplify noise. Denoising alone is also not enough because it does not restore visibility. The best baseline behavior comes from combining denoising and enhancement. However, this is still a controlled synthetic benchmark. The next step should be to run the same evaluation on a real paired dataset, such as LOL, and include a modern deep-learning method like HVI-CIDNet.

---

<!-- Source: NOER_Contribution_Slides_EN.md -->

# NOER_Contribution_Slides_EN.md

# NOER Contribution Slide Add-On

Use these slides if you want the research to look less like a simple method comparison and more like a small paper.

## Slide 1: Proposed Contribution

**Title:** NOER: Noise-Order Enhancement Robustness

Key points:

- Low-light enhancement is usually evaluated under one fixed noisy condition.
- Real low-light images contain different noise levels.
- The order of denoising and enhancement can change the result.
- NOER evaluates both noise robustness and operation-order sensitivity.

Speaker script:

> To add a research contribution, I propose a small evaluation protocol called NOER, which stands for Noise-Order Enhancement Robustness. The idea is that low-light enhancement should not only be tested under one fixed noisy condition. We should also test whether the result changes when noise level increases, and whether denoising should be applied before or after enhancement.

## Slide 2: NOER Metrics

**Title:** Three additional robustness metrics

| Metric | Meaning |
|---|---|
| NRS | PSNR slope as noise sigma increases |
| OSI | PSNR/SSIM difference between operation orders |
| NAI | high-frequency residual amplification ratio |

Speaker script:

> NOER adds three measurements. The first is Noise Robustness Slope, which measures how PSNR changes as noise increases. The second is Order Sensitivity Index, which measures the difference between two pipeline orders, such as Denoise then CLAHE versus CLAHE then Denoise. The third is Noise Amplification Index, which checks whether processing increases high-frequency residual error compared with the noisy input.

## Slide 3: NOER Results

**Title:** Operation order matters for local histogram enhancement

| Method | Mean PSNR ↑ | Mean SSIM ↑ | Mean NAI ↓ |
|---|---:|---:|---:|
| Gamma Correction | 14.24 | 0.565 | 1.189 |
| CLAHE-like | 11.36 | 0.465 | 1.761 |
| Denoise -> Gamma | 15.50 | 0.625 | 0.592 |
| Denoise -> CLAHE | 11.52 | 0.484 | 0.972 |
| CLAHE -> Denoise | 12.74 | 0.569 | 0.892 |

Speaker script:

> The preliminary NOER results show that Denoise followed by Gamma gives the best mean PSNR and the lowest noise amplification index. For CLAHE, the order matters. CLAHE followed by denoising performs better than denoising followed by CLAHE in this synthetic benchmark. This suggests that the evaluation should include pipeline order, not only the final enhancement method.

## Slide 4: Small-Paper Claim

**Title:** Contribution statement

Main claim:

> NOER provides a lightweight and reproducible way to evaluate low-light enhancement pipelines under increasing noise and different denoising/enhancement orders.

Speaker script:

> The contribution of this work is not a new neural network model. Instead, it is an experimental protocol. NOER is lightweight, reproducible, and useful for comparing enhancement pipelines. It can be extended later to real datasets such as LOL and deep-learning methods such as HVI-CIDNet.

---
