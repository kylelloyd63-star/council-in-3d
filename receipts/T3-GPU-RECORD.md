# T3 — Real-GPU test record (Vira RTX 5080, Lane Board)

Date: 2026-11-27 ~19:46–19:57 ET · Lane: heptagon · Agent: duckie-council
Final shipped file: `council-babylon.html` — **1,974,321 B on disk, SHA-256 023eac069027adb4ad10e6957512d4a6eeeb2e6d534327f443559258b7accb9e** (build logs print 1,974,186 = JS string length; disk bytes differ by UTF-8 multibyte characters)
Judge after every change: **5/5 PASS exact** (185/49 · 206/27 · 167/11 · 219/30 + flip).

## Board usage (shared 300 s pool)
8 gpu-run slots, all windowless, charged actuals: 0.76 + 1.34 + 1.46 + 2.09 + 1.34 + 3.17 + 3.28 + 2.96 = **16.4 s**.
One 150 s request was REFUSED (only 143.97 s remained at the time — other lanes had used 156 s); re-asked at 90 s and under. Pool remaining after this lane: ~127.6 s.

## Renderer identity (VERIFIED)
Probe page on Vira's headless Chrome 158: `ANGLE (NVIDIA, NVIDIA GeForce RTX 5080 (0x00002C02) Direct3D11 vs_5_0 ps_5_0, D3D11)` — the runs below are the real GPU, not software rendering.

## The defect T3 existed to find (VERIFIED, and it was real)
On SwiftShader (Mac + VM, every prior gate) the page was perfect. On ANGLE/D3D11 the **label textures were broken per-process**:

| Run | Config | D3D11 result |
|---|---|---|
| 1 | NPOT 512×192 DynamicTexture + opacityTexture | black slabs with garbage speckles |
| 2 | POT 512×256 + opacityTexture | labels fully invisible (opacityTexture zeroes alpha on D3D11) |
| B | POT, no opacityTexture | **clean** (the only DynamicTexture win — a coin flip) |
| Final/G | POT, no opacityTexture | slabs again |
| H | POT, no opacityTexture | invisible again |
| I | + periodic redraw warmup | slabs (redraws cannot fix a per-process bad texture resource) |
| J | + warmup | invisible |
| **K/L/M** | **labels via PNG data-URL `Texture` (image-decode path)** | **3/3 CLEAN, all labels legible** |

Root cause (as far as evidence reaches): Babylon `DynamicTexture` (canvas `texImage2D` upload) lands in a bad state ~9 times out of 10 per fresh process on this ANGLE/D3D11 stack — garbage or empty, consistent within a process, random across processes. Uploading the same canvas as a PNG data-URL image texture is deterministic. Fix shipped: `drawLabel` draws to an offscreen canvas and swaps in a fresh `Texture` per draw (old texture disposed); `Texture` added to the tree-shaken bundle (bundle 1,921,983 → 1,922,100 B).

Mac SwiftShader regression after the fix: clean (shot-du2-mac.png). Labels upright (default texture invertY is correct for the data-URL path).

## fps on the real GPU (honest labels)
Headless captures run under `--virtual-time-budget`, so the page's fps readout is frames per virtual second (≈ real frame cost, not a vsync number): **187 fps on runs L and M at render scale 1.00** (≈5.3 ms/frame, 1,476 vertices, 36 active meshes). Run K's first sample read 0 and its adaptive scaler dipped to 0.75 before settling — a first-second sampling artifact of the virtual clock. A windowed real-time number would cap at the display's refresh; the honest statement is: **the scene is GPU-trivial on an RTX 5080; SwiftShader renders the same scene at 2–5 fps.** The page's fps guard was also patched during T3 so non-finite fps readings print "fps …" instead of "Infinity fps", and the adaptive scaler ignores non-finite samples.

## Evidence files (this folder)
shot-t3-vira.png (run 1 slabs) · shot-vira-A.png (invisible) · shot-vira-B.png (lucky clean) · shot-final-vira.png / shot-vira-G.png (slabs) · shot-vira-H.png (invisible) · shot-vira-I.png (slabs, warmup) · shot-vira-J.png (invisible, warmup) · **shot-vira-K/L/M.png (3/3 clean, shipped file)** · shot-du2-mac.png (Mac regression, shipped file). Staged-file SHA read back at Vira matched the local SHA on the final runs (023eac06…).

## Standing lesson for every lane
Software rendering is not a proxy for real-GPU behavior. Any Babylon/three.js page with canvas textures needs one real-GPU pass before it is called done — and on D3D11, prefer image-decode texture uploads over raw canvas uploads when correctness matters.
