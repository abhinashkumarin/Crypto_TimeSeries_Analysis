# Crypto_TimeSeries_Analysis

<div align="center">
  <img src="https://raw.githubusercontent.com/abhinashkumarin/Crypto_TimeSeries_Analysis/main/src/assets/image.png" alt="CryptoTimeSeries Analysis Banner" width="100%" style="border-radius: 12px; border: 1px solid #30363d;">

  <br />
  <br />

  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)
  ![AntDesign](https://img.shields.io/badge/-AntDesign-%230170FE?style=for-the-badge&logo=ant-design&logoColor=white)
  ![ChartJS](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

  <p align="center">
    <strong>A high-performance Cryptocurrency intelligence platform providing real-time market data, trend analysis, and global news integration.</strong>
  </p>
</div>

---

# 🚀 Crypto Dashboard Project

A React-based cryptocurrency dashboard that integrates multiple APIs to provide:

## ⚡ Key Features

* **📊 Live Market Data:** Track real-time prices, market cap, and daily changes for top 50+ cryptocurrencies.
* **📈 Interactive Analytics:** Visualize historical price data with dynamic time-series charts (3h, 24h, 7d, 30d, 1y, 5y).
* **📰 Global News Feed:** Integrated Bing News API to fetch the most relevant and trending crypto headlines.
* **🎥 Video Insights:** Discover educational content and market tutorials via integrated video search.
* **🔎 Deep Search:** Context-aware search functionality to find specific coins and web insights instantly.
* **📱 Aesthetic UI:** Built with **Ant Design** for a professional, responsive, and user-friendly experience.

---

📌 Project Overview

This project is a comprehensive cryptocurrency dashboard designed to deliver real-time insights into the crypto market. It combines multiple APIs and modern frontend technologies to present market trends, price movements, and related news in a single interface.

The dashboard is built using React and integrates powerful APIs to ensure dynamic and real-time data visualization.

# 📡 APIs Used

| API Name | Purpose | Data Provided |
| :--- | :--- | :--- |
| **CoinRanking** | Core Market Data | Prices, Rankings, Stats, History |
| **Bing News** | Information Flow | Latest Headlines, Source, Timestamps |
| **Bing Search** | Web Context | Related Queries, Web Results |
| **Bing Video** | Media Integration | Tutorials, News Clips, Trends |

## 1️⃣ CoinRanking API (via RapidAPI)

**Purpose:**

- Fetch all cryptocurrencies
- Get single coin details
- Retrieve historical price data
- Get exchanges (Premium required)

**Base URL:**

https://coinranking1.p.rapidapi.com

Key Features:

Real-time crypto data
Market rankings
Coin statistics
Price history

2️⃣ Bing News Search API

Purpose:

Fetch latest cryptocurrency news
Display trending news articles

Base URL:

https://bing-news-search1.p.rapidapi.com

Key Features:

Latest crypto news
Headlines and summaries
Source and publish time
3️⃣ Bing Web Search API

Purpose:

Search crypto-related content
Fetch web results

Base URL:

https://bing-web-search1.p.rapidapi.com

Key Features:

Search results
Related queries
Web-based insights
4️⃣ Bing Video Search API

Purpose:

Fetch crypto-related videos

Base URL:

https://bing-video-search1.p.rapidapi.com

Key Features:

Crypto videos
Tutorials and news
Trending content
🛠️ Technologies Used
React.js
Redux Toolkit
Chart.js / Recharts
Ant Design
RapidAPI
REST APIs
📊 Features
📈 Real-time cryptocurrency prices
📊 Interactive charts and graphs
📰 Latest crypto news updates
🔎 Search functionality
🎥 Video content integration
📱 Responsive UI design
⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone [https://github.com/abhinashkumarin/Crypto_TimeSeries_Analysis.git](https://github.com/abhinashkumarin/Crypto_TimeSeries_Analysis.git)
cd Crypto_TimeSeries_Analysis
🛠️ Installation & Setup
1. Clone the Repository
Bash
git clone [https://github.com/abhinashkumarin/Crypto_TimeSeries_Analysis.git](https://github.com/abhinashkumarin/Crypto_TimeSeries_Analysis.git)
cd Crypto_TimeSeries_Analysis
2. Install Dependencies
Bash
npm install
3. Setup Environment Variables
Create a .env file in the root directory and add your RapidAPI key:

Code snippet
VITE_APP_RAPIDAPI_KEY=your_api_key_here
4. Run the Project
Bash
npm run dev
The app will be live at http://localhost:1573

## 📂 Project Structure

```text
Cryptoverse/
├── 📁 public/          # Static assets
├── 📁 src/
│   ├── 📁 app/         # Redux store & RTK Query configuration
│   ├── 📁 components/  # Reusable UI components (Navbar, Sidebar, etc.)
│   ├── 📁 services/    # API integration & Data fetching logic
│   ├── 📁 assets/      # Branding & local images
│   ├── 📄 App.jsx      # Main routing & application shell
│   └── 📄 main.jsx     # Vite entry point
├── 📄 .env.example     # Template for environment variables
├── 📄 vite.config.js   # Vite build configuration
└── 📄 package.json     # Project dependencies & scripts
📷 Screenshots

Add screenshots here to showcase:

Dashboard UI
Charts
News Section
Search Results
🚀 Future Enhancements
Add machine learning price prediction
Integrate more APIs
Improve UI/UX
Add user authentication
Deploy on cloud platforms
🤝 Contributing

Contributions are welcome!

Fork the repository
Create a new branch
Commit changes
Push to branch
Open a Pull Request
📄 License

This project is licensed under the MIT License.

📞 Contact

For any queries or support, please contact:

Abhinash Kumar

⭐ If you like this project, don't forget to give it a star!
