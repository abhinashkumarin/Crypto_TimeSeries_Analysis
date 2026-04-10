# Crypto_TimeSeries_Analysis

<img width="1926" height="975" alt="image" src="https://github.com/user-attachments/assets/fca82f75-6492-4284-9a38-f137fe5277e5" />

# 🚀 Crypto Dashboard Project

A React-based cryptocurrency dashboard that integrates multiple APIs to provide:

- 📊 Live cryptocurrency market data
- 📈 Historical price charts
- 📰 Latest crypto news
- 🔎 Bing-based search and video results

---

📌 Project Overview

This project is a comprehensive cryptocurrency dashboard designed to deliver real-time insights into the crypto market. It combines multiple APIs and modern frontend technologies to present market trends, price movements, and related news in a single interface.

The dashboard is built using React and integrates powerful APIs to ensure dynamic and real-time data visualization.

# 📡 APIs Used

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
git clone https://github.com/your-username/Crypto_TimeSeries_Analysis.git
cd Crypto_TimeSeries_Analysis
2️⃣ Install Dependencies
npm install
3️⃣ Setup Environment Variables

Create a .env file in the root directory and add:

REACT_APP_RAPIDAPI_KEY=your_api_key_here
4️⃣ Run the Project
npm start

The app will run on:

http://localhost:1573

# 📁 Project Structure

Cryptoverse/
│
├── node_modules/ # Installed dependencies
├── public/ # Static assets
├── src/ # Main source code
│ │
│ ├── app/ # Redux store & configuration
│ ├── assets/ # Images, icons, and static files
│ ├── components/ # Reusable UI components
│ ├── images/ # Project images
│ ├── services/ # API integration & data fetching
│ │
│ ├── App.jsx # Main application component
│ ├── App.css # App styles
│ ├── index.css # Global styles
│ └── main.jsx # Entry point
│
├── .env # Environment variables
├── .env.example # Example env file
├── .gitignore # Git ignored files
├── api_response.json # API sample response
├── api_response_utf8.json # UTF-8 API response
├── newsdata.json # News sample data
├── eslint.config.js # ESLint configuration
├── index.html # Main HTML file
├── package.json # Project dependencies
├── package-lock.json # Dependency lock file
├── vite.config.js # Vite configuration
└── README.md # Project documentation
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
