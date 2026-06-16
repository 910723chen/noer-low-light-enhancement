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
