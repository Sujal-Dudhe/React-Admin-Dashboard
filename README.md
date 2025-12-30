# React Admin Dashboard

![License](https://img.shields.io/badge/license-MIT-blue.svg)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A modern, high-performance **Admin Dashboard** application built with **React**, **Vite**, and **Tailwind CSS**. This project features a sleek dark-themed UI, interactive data visualizations using **Recharts**, and smooth animations powered by **Framer Motion**.

## ![Dashboard Preview](./public/preview.png)

## ✨ Features

- **📊 Interactive Analytics**: Real-time data visualization using Recharts (Line, Bar, Area, Pie charts).
- **🎨 Modern Aesthetics**: Premium dark mode design with glassmorphism effects and gradients.
- **⚡ High Performance**: Built with Vite for lightning-fast development and production builds.
- **📱 Fully Responsive**: Optimized for desktops, tablets, and mobile devices using Tailwind CSS.
- **✨ Smooth Animations**: Dynamic layout transitions and micro-interactions using Framer Motion.
- **🧩 Modular Components**: Well-structured codebase with reusable components.
- **🛠️ Feature-Rich Pages**:
  - **Overview**: General insights and key metrics.
  - **Products**: Management and tracking of product inventory.
  - **Users**: User demographics and activity tracking.
  - **Sales**: detailed sales performance analysis.
  - **Orders**: Order status and history management.
  - **Analytics**: Deep dive into performance data and AI insights.
  - **Settings**: Application and user profile configuration.

---

## 🚀 Technologies Used

- **[React](https://react.dev/)**: Frontend library for building the UI.
- **[Vite](https://vitejs.dev/)**: Next-generation frontend tooling.
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework.
- **[Framer Motion](https://www.framer.com/motion/)**: Production-ready animation library for React.
- **[Recharts](https://recharts.org/)**: Composable charting library built on React components.
- **[Lucide React](https://lucide.dev/)**: Beautiful & consistent icon library.
- **[React Router](https://reactrouter.com/)**: Standard routing library for React.

---

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** installed

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Sujal-Dudhe/React-Admin-Dashboard.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd React-Admin-Dashboard
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 📂 Project Structure

```bash
src/
├── components/            # Reusable UI components
│   ├── analytics/         # Analytics specific components
│   ├── common/            # Shared components (Sidebar, Header, etc.)
│   ├── orders/            # Orders specific components
│   ├── overview/          # Overview specific components
│   ├── products/          # Products specific components
│   ├── sales/             # Sales specific components
│   ├── settings/          # Settings specific components
│   └── users/             # Users specific components
├── pages/                 # Page components (routed views)
│   ├── AnalyticsPage.jsx
│   ├── OrdersPage.jsx
│   ├── OverviewPage.jsx
│   ├── ProductsPage.jsx
│   ├── SalesPage.jsx
│   ├── SettingsPage.jsx
│   └── UsersPage.jsx
├── App.jsx                # Main application component with Routing
└── main.jsx               # Entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
