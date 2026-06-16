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
