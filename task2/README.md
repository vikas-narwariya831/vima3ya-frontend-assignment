# Geometric Voyager — Task 2 (3D Model Viewer)

Welcome! This is my implementation for **Task 2**, where I built a high-performance 3D viewer using **React**, **Three.js (R3F)**, and **Vite**.

The goal was to create a 3D experience that loads fast, looks premium, and handles memory properly.

## How to Get It Running

Once you've cloned the repo, just follow these simple steps:

1. **Go into the task folder**:
    ```bash
    cd task2
    ```

2. **Install the dependencies**:
    (Make sure you have Node.js installed)
    ```bash
    npm install
    ```

3. **Start the development server**:
    ```bash
    npm run dev
    ```

4. **Open your browser**:
    Vite will give you a local URL (usually http://localhost:5173). Open that up to see the 3D viewer in action!

## Tech Stack
* **Vite** (for that lightning-fast dev experience)
* **React** (to manage the UI and tabs)
* **Three.js / React Three Fiber** (the 3D engine)
* **Drei** (for helpful 3D helpers like Draco and Stage)
* **Tailwind CSS** (for the sleek HUD design)

## Cool Features I Added
* **Draco Compression**: The 3D models are compressed to keep the download size tiny.
* **Lazy Loading**: I'm using **React.lazy** to make sure the Three.js library doesn't block the initial page load.
* **Premium HUD**: A clean interface with a custom-designed tab system to switch between the **Cube** and the **Cylinder**.
* **Post-Processing**: Added a touch of **Bloom** and **Vignette** to make the scene look professional and "expensive."

## Performance Notes
Check out the **NOTES.md** file in this folder for more technical details on the compression stats and why I chose this specific architecture.

Hope you enjoy exploring the geometry!
