# Monis.rent Interactive Workspace Builder

Access the website here
https://monis-rent-lake.vercel.app/ 

## 🚀 Key Features
- **Interactive Workspace**: Drag and drop equipment (monitors, standing desks, ergonomic chairs) onto a virtual workspace.
<img src="https://i.ibb.co.com/Kxrj2PJZ/image-2026-04-06-073552143.png" alt="image-2026-04-06-073552143" border="0">

- **Instant Apply Presets**: Instantly apply professionally curated workspace templates
<img src="https://i.ibb.co.com/ns2QHBKg/image-2026-04-06-073432320.png" alt="image-2026-04-06-073432320" border="0">

- **Responsive**: A seamless mobile experience with a dedicated sliding equipment drawer and horizontal-scrollable canvas.
<img src="https://i.ibb.co.com/hFNH7SJS/image-2026-04-06-073635921.png" alt="image 2026 04 06 073635921" border="0">

- **One Theme**: Recreate [Monis](https://my.monis.rent/categories/monitors/bali) to be included inside builder with simple home decoration.
<img src="https://i.ibb.co.com/prZd6r9N/image-2026-04-06-073716573.png" alt="image-2026-04-06-073716573" border="0">

- **Checkout & Summary**: Checkout and summary about added product.
<img src="https://i.ibb.co.com/JRL3jYHN/image-2026-04-06-073900009.png" alt="image 2026 04 06 073900009" border="0">
<img src="https://i.ibb.co.com/0psB4vfK/image-2026-04-06-073921176.png" alt="image 2026 04 06 073921176" border="0">

- **Multi Price using Rate**: Dynamic pricing rate using static rate conversion, and fully integrated into product price.
<img src="https://i.ibb.co.com/C3Rx3tsP/image-2026-04-06-074209589.png" alt="image 2026 04 06 074209589" border="0">

- **Real Product**: Using available JSON directly from [Monis](https://my.monis.rent/categories/monitors/bali).


## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Drag & Drop**: [@dnd-kit/core](https://dnd-kit.com/)
- **Icons & Assets**: Custom SVG icons and mix-blend-multiply images for realistic lighting.
- **Apps & IDE**: Antigravity with Claude Opus and ChatGPT.

## 📂 Project Structure

- `src/app/`: Next.js App Router pages and layouts.
- `src/components/`: Reusable UI components (Canvas, ProductSelector, PresetTemplates).
- `src/store/`: Zustand state management for workspace state and persistence.
- `src/data/`: Product catalog and configuration data.
- `public/`: Static assets including high-quality product renders.

## 📦 Getting Started

- Scrap the data from [Monis](https://my.monis.rent/categories/monitors/bali) (See network tab and analyze json file).
- Generate JSON data into my own list for data manipulation.
- Create PRD about this project for task breakdown and what to do next.
- Duplicate [Monis](https://my.monis.rent/categories/monitors/bali) style and theme.

## 📝 Notes

- Using mix-blend-multiply for product images to make it blend with the background. (It create the product look fade). Because i cant remove every image background manually, since i used real product from [Monis](https://my.monis.rent/categories/monitors/bali).

---