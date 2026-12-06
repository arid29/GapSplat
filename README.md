# GapSplat

**Two Views, One World: Generative Wide-Baseline Stereo Reconstruction**

The research project website lives in [`docs/`](docs/). It contains saved novel-view comparisons, the method overview, interactive Gaussian reconstructions, and feedback ablations.

## Website

The intended GitHub Pages address is **https://arid29.github.io/GapSplat/**.

To deploy, open **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included `Deploy project page` workflow publishes `docs/` on updates to `main`.

For local preview:

```bash
python3 -m http.server 8000 --directory docs
```

Open `http://localhost:8000`. No build step or external JavaScript dependency is required.

## Editing

- `docs/index.html`: page text, navigation, method diagram, and hero scenes.
- `docs/assets/site.css`: responsive layout and typography.
- `docs/assets/site.js`: page-level behavior and reduced-motion support.
- `docs/assets/results.js`: result manifests, synchronized videos, and the Gaussian viewer.

Videos retain their original 256 × 256 pixels and are not enlarged beyond that display size. Large Gaussian assets load only after clicking **Explore in 3D**. The original scientific media are preserved.

The viewer's ellipse projection and sorting design are adapted from [antimatter15/splat](https://github.com/antimatter15/splat); see the [MIT attribution](docs/assets/gaussian-viewer-LICENSE.txt).

This repository currently contains the project website. It does not contain the training or inference implementation.

## Paper metadata and results

Authors: Arindam Dutta, Sarosij Bose, and Amit K. Roy-Chowdhury, University of California, Riverside.

`docs/assets/metrics-data.js` contains the values transcribed from Tables 1–5 of the supplied manuscript. The manuscript PDF is intentionally excluded from the website; add a public paper/arXiv link when available. No venue or publication status is asserted.
