# I-Finance App 💵

A modern web-based simulation and ledger platform for Sharia credit financing (I-Finance). Built with a robust web ecosystem (Vite + React + Tailwind CSS), this application is designed specifically with Capacitor integration, allowing it to natively run on Android and iOS devices.

## 🚀 Key Features
- **Admin Dashboard**: Comprehensive customer data recording and dynamic financial summary management.
- **Consumer Credit Simulation**: Real-time Sharia credit calculator (handling Base Price, Down Payment, and fixed Margin computations).
- **Ledger & Accounting**: Fully interactive bookkeeping system to record cash flow, accounts receivable, balance sheets, and chronological transaction history.
- **Native Navigation**: Advanced hardware back-button listener for Android gestures utilizing the `@capacitor/app` plugin, ensuring smooth mobile user experience.
- **Hybrid Ready**: Adaptive responsive layouts that look sleek on web browsers and feel premium when compiled as a mobile Webview app.

## 🛠 Tech Stack
- **[React 18](https://react.dev/)**
- **[Vite](https://vitejs.dev/)** (Lightning-fast development environment)
- **[Tailwind CSS](https://tailwindcss.com/)** (Utility-first styling framework)
- **[Lucide React](https://lucide.dev/)** (Clean and lightweight SVG icons)
- **[Capacitor](https://capacitorjs.com/)** (Cross-platform native runtime for web apps)

## 💻 Running the Project (Development)

1. Make sure you have **Node.js** installed on your machine.
2. Clone this repository to your local directory:
   ```bash
   git clone https://github.com/YOUR_GITHUB_NAME/i-finance-app.git
   cd i-finance-app
   ```
3. Install project dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *Navigate to http://localhost:5173 in your browser to view the app.*

## 📱 Mobile Build Guide (Android)
Since this project is equipped with Capacitor, you can easily build it into an `.apk` or sync it with Android Studio for physical device testing:
```bash
# Build the production web assets
npm run build

# Sync the assets into the native Android folder
npx cap sync android

# Open the project in Android Studio
npx cap open android
```
*Note: Make sure Android Studio is properly installed and configured.*
