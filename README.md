# LUMIÈRE — Avant-Garde Atelier Storefront

LUMIÈRE is a high-end, conceptual, and immersive e-commerce storefront showcasing premium technical apparel, avant-garde footwear, and architectural accessories. Developed with React, Vite, and a meticulously crafted custom CSS design system, LUMIÈRE delivers a premium visual experience characterized by dark mode aesthetics, glassmorphism, editorial typography, and smooth micro-animations.

---

## ✨ Features & Architecture

- **Immersive Visual Design**: High-contrast, dark-mode design system with floating glow blobs, glassmorphism panels, and bespoke editorial typography (`Epilogue`, `Manrope`, and `Space Grotesk`).
- **Interactive Shopping Experience**:
  - **Dynamic Catalog**: Filter products by category, search by term, or sort by price and rating.
  - **Atelier Product Details**: Multi-image viewports, color selection, interactive size pickers, and real-time inventory checks.
  - **Cart & Wishlist**: Fully persistent client-side cart and wishlist contexts with dynamic state.
- **Modern User Flows**:
  - **Checkout System**: Multi-step mock checkout with summary calculations, billing info, and order validation.
  - **Order Confirmation**: High-fidelity receipt generator with unique order IDs.
  - **Customer Portal**: Account profile summary, mock transaction history, and custom addresses.
  - **Journal Section**: Editorial blog layout detailing the philosophy of technical outerwear and modular design.
- **Dynamic Feedback**: Custom non-blocking Toast notification system.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Router**: [React Router v7](https://reactrouter.com/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (High performance custom styling system leveraging CSS Variables and GPU-accelerated keyframe animations)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   cd LUMIERE
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Access the storefront locally at `http://localhost:5173`.

### Production Build
To build the application for deployment:
```bash
npm run build
```
This generates a highly optimized static bundle in the `dist/` directory.

---

## 🎨 Design System & Customization

The design system variables are defined in [src/index.css](file:///d:/PROjects/LUMIERE/src/index.css):
- **Palette**: Monochromatic deep slate background (`#0e0e13`) highlighted by a futuristic soft indigo primary (`#a8a4ff`) and cyan secondary (`#00d2fd`).
- **Typography**:
  - **Headlines**: *Epilogue* (bold, uppercase, sharp spacing).
  - **Body**: *Manrope* (highly readable, geometric).
  - **Labels / Monospace**: *Space Grotesk* (technical, technical metadata feeling).
- **Glassmorphism**: Rendered via `.glass-panel`, `.glass-card`, `.glass-input`, and `.glass-button`.

