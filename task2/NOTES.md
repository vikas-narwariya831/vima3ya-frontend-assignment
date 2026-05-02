# Task 2 Implementation Notes

Hey! Here's a quick breakdown of how I handled the 3D Model Viewer task. I focused on making the page feel "premium" while keeping the loading times as low as possible.

### 1. Model Compression (Draco)
I used `gltf-pipeline` to compress the original model. Even though the model was small to begin with, Draco compression still shaved off some bytes:
Original size: 1.94 KB
Compressed size: 1.43 KB
It might not look like much for a simple cube, but for complex models, this technique can reduce file sizes by up to 90%, which is huge for web performance.

### 2. Why I Lazy Loaded Three.js
Three.js is a bit of a "heavyweight" library. If I had imported it normally, the browser would have waited to download the entire 3D engine before even showing the first pixel of the website.

By using `React.lazy` and `Suspense`, the main UI (the HUD and the background) loads instantly. The user sees the animated "Neural Engine" loader while the 3D stuff is still downloading in the background. It makes the site feel way faster.

### 3. What happens if we forget `dispose()`?
This is a big one. Three.js objects (like geometries and textures) don't get cleaned up by JavaScript's normal garbage collector because they are stored on the GPU. 

If I didn't use `dispose()`, every time you switch tabs (between the Model and the Cylinder) or refresh the component, the old objects would stay stuck in the GPU memory. Eventually, the browser would run out of video memory and the whole tab would crash. It's like leaving the water running—eventually, it’s going to overflow.

### 4. Extra Touches
*   **Tab System**: I added a toggle so you can check out the Cube and the Cylinder separately.
*   **Aesthetics**: I went with a clean, light-themed "Studio" look with soft shadows and a bit of post-processing (Bloom and Vignette) to give it that high-end feel.
