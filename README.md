# NyaySetu 🧑‍⚖️

<p align="center">
  <a href="https://github.com/nyayasetu/nyayasetu">
    <img src="https://img.shields.io/badge/NyaySetu-Legal%20AI%20Platform-blue?style=for-the-badge&logo=law" alt="NyaySetu - Legal AI Platform">
  </a>
  <a href="https://github.com/nyayasetu/nyayasetu/stargazers">
    <img src="https://img.shields.io/github/stars/nyayasetu/nyayasetu?style=for-the-badge" alt="GitHub stars">
  </a>
  <a href="https://github.com/nyayasetu/nyayasetu/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License: MIT">
  </a>
  <a href="https://github.com/nyayasetu/nyayasetu/releases">
    <img src="https://img.shields.io/badge/Version-0.1.0-orange?style=for-the-badge" alt="Version">
  </a>
</p>

<p align="center">
  <b>Democratizing Legal Access in India through AI-Powered Solutions</b><br>
  <sub>An all-in-one legal tech platform for case prediction, document analysis, draft generation, and lawyer discovery</sub>
</p>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [API Integration](#api-integration)
- [Contributing](#contributing)
- [License](#license)
- [Support](#support)

---

## About

NyaySetu (न्याय सेतु — "Bridge to Justice") is a comprehensive legal technology platform designed to make legal services accessible to every Indian citizen. The platform leverages artificial intelligence to simplify complex legal processes, empower users with informed decisions, and connect them with qualified legal professionals.

> **Sanskrit**: न्याय (Nyāya) = Justice | सेतु (Setu) = Bridge

The platform addresses critical gaps in India's legal ecosystem by providing:
- AI-powered case outcome predictions
- Simplified legal document analysis
- Automated legal draft generation
- Direct access to verified legal experts

---

## Features

### 🤖 Legal Intake Chatbot
- AI-powered conversational interface for initial legal consultation
- Multi-language support (English & Hindi)
- Smart category and jurisdiction detection
- Confidence scoring for case assessment
- Warning indicators for complex legal situations

### 📄 Document Analysis
- Upload and analyze legal documents (contracts, agreements, notices)
- AI-powered extraction of key terms and obligations
- Simplified explanations in plain language
- Risk assessment and flagging of critical clauses

### 📝 Legal Draft Generator
- Generate professional legal documents
- Support for multiple document types:
  - Legal Notices
  - Demand Letters
  - Affidavits
  - Petitions
  - Agreements
- AI-assisted writing with contextual suggestions

### 🔮 Case Prediction Results
- AI-powered case outcome predictions
- Confidence scores and probability assessments
- Cost and time estimation
- Historical case data analysis
- Actionable recommendations and next steps

### 👨‍⚖️ Lawyer Directory
- Search and filter verified lawyers
- Specialization-based filtering
- Location and language preferences
- Consultation method options (in-person/virtual)
- Rating and review system

### 📊 User Dashboard
- Track ongoing cases and legal matters
- Manage generated legal drafts
- Activity history and analytics
- Profile and preference management

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 18 |
| **Build Tool** | Vite |
| **Styling** | TailwindCSS |
| **State Management** | Redux Toolkit |
| **Routing** | React Router v6 |
| **Forms** | React Hook Form |
| **Animations** | Framer Motion |
| **Data Visualization** | D3.js |
| **Icons** | Lucide React |
| **HTTP Client** | Axios |
| **Date Handling** | date-fns |
| **Testing** | Jest + React Testing Library |

---

## Project Structure

```
nyayasetu/
├── public/                     # Static assets
│   ├── _redirects             # SPA redirect rules
│   ├── manifest.json         # PWA manifest
│   └── assets/               # Images and media
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Base UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Checkbox.jsx
│   │   │   └── LanguageToggle.jsx
│   │   ├── AppIcon.jsx      # Icon wrapper
│   │   ├── AppImage.jsx     # Image wrapper
│   │   ├── ErrorBoundary.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/               # Page components
│   │   ├── home-landing/   # Landing page
│   │   ├── legal-intake-chatbot/    # AI chatbot
│   │   ├── document-analysis/       # Document analyzer
│   │   ├── legal-draft-generator/   # Draft generator
│   │   ├── case-prediction-results/ # Case predictions
│   │   ├── lawyer-directory/        # Lawyer search
│   │   ├── user-dashboard/          # User dashboard
│   │   └── NotFound.jsx             # 404 page
│   ├── styles/              # Global styles
│   │   ├── index.css
│   │   └── tailwind.css
│   ├── utils/               # Utility functions
│   │   └── cn.js           # Class name merger
│   ├── App.jsx             # Root component
│   ├── Routes.jsx          # Route definitions
│   └── index.jsx          # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.mjs        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
├── jsconfig.json         # JS config for paths
└── README.md            # This file
```

---

## Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v14.x or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nyayasetu/nyayasetu.git
   cd nyayasetu
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

5. **Serve production build**
   ```bash
   npm run serve
   # or
   yarn serve
   ```

The application will be available at `http://localhost:5175`

---

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# API Configuration
VITE_API_BASE_URL=https://api.nyayasetu.com
VITE_API_KEY=your_api_key_here

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_CHATBOT=true

# Optional: Analytics
VITE_GA_TRACKING_ID=GA-XXXXXXXXX
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server on port 5175 |
| `npm run build` | Build for production (output: `/build`) |
| `npm run serve` | Serve the production build locally |

---

## API Integration

NyaySetu is designed to integrate with backend legal AI services. The frontend handles:

- User interface and interactions
- Form validation and data processing
- State management via Redux
- API communication via Axios

To connect to your backend:

1. Update `VITE_API_BASE_URL` in your `.env` file
2. Modify API service files in `src/services/` (create if needed)
3. Update authentication handlers as required

---

## Contributing

We welcome contributions! Here's how you can help:

### Ways to Contribute
- 🐛 Report bugs and issues
- 💡 Suggest new features
- 📖 Improve documentation
- 🔧 Submit pull requests
- 🎨 Enhance UI/UX

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## Support

<p align="center">
  <b>⭐ Show your support</b><br>
  If this project helped you, please give it a star!
</p>

<p align="center">
  <a href="https://github.com/nyayasetu/nyayasetu">
    <img src="https://img.shields.io/github/stars/nyayasetu/nyayasetu?style=social" alt="Star us">
  </a>
  <a href="https://github.com/nyayasetu/nyayasetu/issues">
    <img src="https://img.shields.io/github/issues/nyayasetu/nyayasetu?style=social" alt="Issues">
  </a>
</p>

---

<p align="center">
  <sub>Built with ❤️ for India's legal accessibility</sub><br>
  <sub>© 2025 NyaySetu. All rights reserved.</sub>
</p>
├── index.html          # HTML template
├── package.json        # Project dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
└── vite.config.js      # Vite configuration
```

## 🧩 Adding Routes

To add new routes to the application, update the `Routes.jsx` file:

```jsx
import { useRoutes } from "react-router-dom";
import HomePage from "pages/HomePage";
import AboutPage from "pages/AboutPage";

const ProjectRoutes = () => {
  let element = useRoutes([
    { path: "/", element: <HomePage /> },
    { path: "/about", element: <AboutPage /> },
    // Add more routes as needed
  ]);

  return element;
};
```

## 🎨 Styling

This project uses Tailwind CSS for styling. The configuration includes:

- Forms plugin for form styling
- Typography plugin for text styling
- Aspect ratio plugin for responsive elements
- Container queries for component-specific responsive design
- Fluid typography for responsive text
- Animation utilities

## 📱 Responsive Design

The app is built with responsive design using Tailwind CSS breakpoints.


## 📦 Deployment

Build the application for production:

```bash
npm run build
```

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by React and Vite
- Styled with Tailwind CSS

Built with ❤️ on Rocket.new
