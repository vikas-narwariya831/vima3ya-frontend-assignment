# Multi-Section Form — Task 1

Hey! Here is how I tackled Task 1. I wanted to build a form that doesn't just look good but actually feels smooth to use. 

I went with a clean, professional white theme because it's easy on the eyes and feels high-end.

## Getting Started

1.  **Jump into the folder**:
    ```bash
    cd task1
    ```

2.  **Grab the dependencies**:
    ```bash
    npm install
    ```

3.  **Run the project**:
    ```bash
    npm run dev
    ```

4.  **Take a look**:
    Open the local link in your browser (Vite usually puts it at `http://localhost:5173`).

## What I focused on

*   **A Sidebar that actually works**: I built a scroll-spy system so the sidebar keeps track of where you are. If you scroll down to Section D, the sidebar updates instantly so you never feel lost.
*   **Helping the user with errors**: No one likes hunting for red text. If you miss something, the form will smoothly scroll you right to the mistake and focus the input so you can fix it immediately.
*   **Validation that isn't annoying**: Errors only show up after you've tried to submit. Once they appear, they update in real-time as you type, which is much less frustrating than seeing errors while you're still typing your name.
*   **Polished feel**: I used `Framer Motion` for a nice loading overlay and some subtle transitions to make the whole thing feel snappy.

## The Tech I Used
*   **React + Vite** (for speed)
*   **Formik & Yup** (to keep the form logic solid)
*   **Tailwind CSS** (to keep the styling clean and easy to maintain)
*   **Lucide React** (for the icons)

Hope you like the clean look!
