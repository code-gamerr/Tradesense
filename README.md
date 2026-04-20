# TradeSense AI 📈

A behavioral analytics platform for retail investors that reveals **how you trade**, not just what you traded. Get AI-powered insights, track strategy performance, and improve your trading decisions.

![React](https://img.shields.io/badge/React-19.2.5-blue)
![Firebase](https://img.shields.io/badge/Firebase-12.12.0-orange)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Problem Statement

Existing platforms show trade history but lack behavioral insights:
- **Zerodha/Groww**: Shows trades, no behavioral analysis
- **TradingView**: Chart-focused, not strategy-focused  
- **Excel journals**: Manual, error-prone, no visualization

**TradeSense AI** provides behavioral analytics + structured performance tracking.

## ✨ Features

### 🔐 Authentication
- Secure email/password authentication via Firebase
- Protected routes with user session management

### 📊 Trade Journal (CRUD)
- Log trades with stock name, entry/exit price, quantity, strategy
- Auto-calculated P&L: `(exitPrice - entryPrice) × quantity`
- Full CRUD operations (Create, Read, Update, Delete)
- Real-time sync with Firestore

### 📈 Strategy Performance Dashboard
- Win rate tracking
- Total P&L and average profit per trade
- Strategy breakdown with interactive charts
- Best/worst trade identification
- Win/Loss pie chart visualization

### 🤖 AI Insight Engine (v1)
Rule-based behavioral pattern analysis:
- Strategy performance analysis
- Loss streak detection
- Day-of-week performance patterns
- Overtrading alerts
- Risk-reward ratio analysis

### 👀 Watchlist Manager
- Track stocks with priority levels (High/Medium/Low)
- Add personal notes for each stock
- Full CRUD operations

### 📉 Performance Timeline Analytics
- Monthly profit trend (Area chart)
- Cumulative P&L tracking (Line chart)
- Monthly breakdown table
- Trade count per month

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router DOM v7
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Backend**: Firebase (Authentication + Firestore)
- **State Management**: Context API + Custom Hooks
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/tradesense-ai.git
cd tradesense-ai
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase**

Create a `.env` file in the root directory:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. **Set up Firebase**

- Go to [Firebase Console](https://console.firebase.google.com/)
- Create a new project
- Enable **Authentication** → Email/Password
- Create **Firestore Database** in production mode
- Copy your config to `.env`

5. **Deploy Firestore Security Rules**

In Firebase Console → Firestore Database → Rules, paste the content from `firestore.rules` and publish.

6. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
tradesense-ai/
├── src/
│   ├── components/       # Reusable UI components
│   ├── contexts/         # React Context providers
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Route pages
│   ├── services/         # Firebase services
│   ├── utils/            # Utility functions (AI insights, stats)
│   ├── constants/        # App constants
│   └── routes/           # Route protection
├── public/               # Static assets
├── firestore.rules       # Firestore security rules
└── .env.example          # Environment variables template
```

## 🎨 Screenshots

### Dashboard
View your trading statistics, AI insights, and recent trades.

### Add Trade
Log trades with auto-calculated P&L preview.

### Analytics
Track your performance over time with interactive charts.

## 🔒 Security

- User-scoped Firestore security rules
- Protected routes requiring authentication
- Environment variables for sensitive config
- Firebase Auth for secure authentication

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Firebase Hosting

```bash
npm run build
firebase init hosting
firebase deploy --only hosting
```

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables

## 📊 Database Schema

### Collections

**users/{userId}**
```javascript
{
  name: string,
  email: string,
  createdAt: string
}
```

**trades/{tradeId}**
```javascript
{
  userId: string,
  stockName: string,
  entryPrice: number,
  exitPrice: number,
  quantity: number,
  strategy: string,
  tradeType: string,
  profitLoss: number,
  notes: string,
  timestamp: timestamp
}
```

**watchlist/{watchId}**
```javascript
{
  userId: string,
  stockName: string,
  priority: string,
  notes: string,
  createdAt: timestamp
}
```

## 🗺️ Roadmap

### v1 (Current)
- ✅ Authentication system
- ✅ Trade journal with CRUD
- ✅ Strategy performance dashboard
- ✅ Rule-based AI insights
- ✅ Watchlist manager
- ✅ Performance analytics

### v2 (Planned)
- [ ] Broker API integration (Zerodha, Groww)
- [ ] Live stock price fetching
- [ ] OpenAI/Gemini natural language insights
- [ ] AI risk scoring system
- [ ] P&L prediction models
- [ ] Community strategy sharing
- [ ] Export reports (PDF/CSV)
- [ ] Mobile app (React Native)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Firebase for backend infrastructure
- Recharts for beautiful data visualizations
- Tailwind CSS for styling
- React team for the amazing framework

## 📧 Support

For support, email your-email@example.com or open an issue in the repository.

---

Made with ❤️ for retail investors
