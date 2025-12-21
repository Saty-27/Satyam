# A.I.R. - COMPREHENSIVE APPLICATION GUIDE

## 📋 TABLE OF CONTENTS
1. [Application Overview](#application-overview)
2. [Core Pages](#core-pages)
3. [Page-by-Page Detailed Breakdown](#page-by-page-detailed-breakdown)
4. [Component Library](#component-library)
5. [Design System](#design-system)
6. [Data Flow & Architecture](#data-flow--architecture)

---

## 🎯 APPLICATION OVERVIEW

### What is A.I.R.?
**A.I.R. (Autonomous Investment Reagent)** is an emotion-driven financial intelligence platform designed to help Indian investors (targeting Satyam) understand and mitigate emotional biases in investment decision-making.

### Core Mission
- Teach financial literacy through gamification and interactive gameplay
- Help investors recognize emotional patterns (fear, greed, FOMO, panic)
- Provide real market data with emotional context
- Build portfolios aligned with risk profiles
- Educate through game mechanics (Wealth Ascension, Emotional Market Labyrinth)

### Technology Stack
- **Frontend:** React 18 + TypeScript + TailwindCSS + Framer Motion
- **Backend:** Express.js + TypeScript + PostgreSQL (Neon)
- **Database ORM:** Drizzle ORM
- **UI Components:** Radix UI + Custom components
- **Charts:** Recharts
- **Routing:** Wouter (lightweight router)
- **Icons:** Lucide React (genuine, specific icons)
- **Database:** PostgreSQL with Neon backend

### Design Language
- **Theme:** Dark purple gradient with cyan/blue neon accents
- **Colors:** 
  - Primary: #0E021A (dark purple)
  - Secondary: #1A093E (medium purple)
  - Accent: #00D4FF (cyan)
  - Positive: #00FF00 (green)
  - Negative: #FF0000 (red)
- **Typography:** Poppins font family
- **Effects:** Glassmorphism, glowing text, animated particles

---

## 📄 CORE PAGES

### **1. HOME PAGE (/)**
**File:** `client/src/pages/home.tsx` (1058 lines)

#### Purpose
Main landing page and entry point to the application. Introduces A.I.R. platform with interactive elements and calls-to-action.

#### Key Containers & Sections

**A. Navigation Bar (Sticky)**
- Displays A.I.R. logo with animated gradient
- Desktop navigation: Links to Market, Portfolio, Planner, Companies, Broker, Game, Learn
- Mobile: Hamburger menu with slide-out navigation
- Background: Glassmorphic (50% transparent black + backdrop blur)

**B. Hero Section**
- Large animated title: "Emotion + Intelligence = Smarter Investments"
- Rotating tagline system (changes every 3 seconds between 3 options)
- Search bar for company analysis
- Animated search status indicator
- Blue gradient background with particles
- CTA: "Analyze Now" button

**C. Live Emotion Index**
- Real-time market sentiment display
- Shows current market Fear/Greed index
- Color-coded: Green (positive), Red (negative), Purple (neutral)
- Updates dynamically

**D. Feature Cards Grid**
- 6 cards showcasing platform features
- Each card: Icon + Title + Description + Hover animation
- Features: "AI-Powered", "Real-Time", "Educational", "Secure", "Fast", "Personalized"

**E. Chat Interface Preview**
- Mock AI chatbot display
- Shows sample user messages and AI responses
- Demonstrates company analysis capability
- Animated response typing effect

**F. Portfolio Metrics Dashboard**
- Shows Total Value, Risk Level, Stability
- Visual progress bars for each metric
- Color-coded risk indicators

**G. Market Emotion Simulation**
- Fear/Greed slider (0-100)
- Real-time emotion event display
- Shows portfolio impact scenarios
- "What if?" planning

**H. Broker Integration Section**
- Shows available broker connections (Zerodha, Upstox, AngelOne)
- Broker logos with animated hover effects
- Brief description of integration benefits

**I. Footer**
- Links to key pages
- Contact information
- Copyright and legal

#### Animations Used
- Fade-in on scroll
- Slide-up on entrance
- Rotate on hover
- Scale transformations
- Staggered delays for visual flow

#### Data Sources
- Real-time market data from API
- Sentiment analysis data
- Portfolio data if user logged in
- Emotional events from backend

---

### **2. MARKET PAGE (/market)**
**File:** `client/src/pages/market.tsx` (1020 lines)

#### Purpose
Displays real-time market data with emotional context. Shows sector performance, sentiment analysis, volatility index.

#### Key Containers & Sections

**A. Header Container**
- Sticky navigation with back button
- Market status indicators
- Time period selector (1D, 1W, 1M, 3M, 6M, 1Y, 5Y)
- Market open/close status

**B. Market Overview Cards (Grid)**
- **Index Performance Card:** Nifty50/BSE indices
- **Sentiment Card:** Overall market sentiment with percentage
- **Volatility Card:** VIX index with color coding
- **Liquidity Card:** Market liquidity metrics

**C. Sector Performance Section**
- 6-sector breakdown: IT, Banking, Pharma, Auto, Energy, Real Estate
- Each sector shows:
  - Current price
  - Percentage change (color-coded)
  - Sentiment emoji (🚀, 💪, 😊, 😐, 😰, 😢, 💀)
  - Trend sparkline

**D. Market Charts**
- **Main Chart:** Area/Line chart showing market trend
- Multiple timeframe options
- Interactive tooltip on hover
- Y-axis: Price values
- X-axis: Time periods

**E. Top Gainers/Losers Table**
- Displays top 5 gainers
- Displays top 5 losers
- Shows: Company name, symbol, price, change%, sentiment

**F. Emotion Heatmap**
- Visual representation of market emotional state
- Different colors for different emotions
- Grid showing sector-wise emotional patterns

**G. News & Events Section**
- Latest market news
- Economic events
- Sentiment impact indicators

#### Color Coding
- Green (#00FF00): Positive movement
- Red (#FF0000): Negative movement
- Cyan (#00D4FF): Neutral/Info
- Gradient colors for intensity

#### Real-Time Updates
- Market data refreshes every 5 seconds
- Emotion indicators update with price changes
- Sentiment analysis refreshes continuously

---

### **3. PORTFOLIO PAGE (/portfolio)**
**File:** `client/src/pages/portfolio.tsx` (733 lines)

#### Purpose
Manage, analyze, and optimize investment portfolio. Shows holdings, allocation, risk metrics, and tax calculations.

#### Key Containers & Sections

**A. Portfolio Header**
- Total Portfolio Value (₹)
- Overall gain/loss (percentage)
- Portfolio allocation pie chart
- Risk level indicator

**B. Holdings Management Section**
- **Add Holdings Form:**
  - Company name input (autocomplete)
  - Number of shares input
  - Current value input
  - Add button
- **Holdings Table:**
  - Company name + symbol
  - Number of shares
  - Entry price
  - Current price
  - Total value
  - Gain/loss (₹ and %)
  - Delete button (trash icon)

**C. Portfolio Allocation Visualization**
- **Pie Chart:** Shows allocation by company
- **Color-coded segments:** Each holding has unique color
- **Sector-wise:** Groups by sector
- **Instrument-wise:** Groups by asset type (stocks, mutual funds, bonds)

**D. Risk Assessment**
- Current risk level (Low/Medium/High)
- Risk breakdown by holding
- Concentration risk indicator
- Diversification score

**E. Performance Metrics**
- YTD Return
- Absolute Return
- Volatility (standard deviation)
- Beta coefficient
- Sharpe Ratio

**F. Portfolio Analyzer**
- Click "Analyze" button to get AI recommendations
- Shows:
  - Rebalancing suggestions
  - Risk mitigation strategies
  - Diversification recommendations
  - Sector rotation advice
- Loading state with animated spinner

**G. Tax Calculator Section**
- **Investment Type Selector:** Equity, Mutual Fund, Bond
- **Input Fields:**
  - Purchase Price
  - Sale Price
  - Quantity
  - Purchase Date
  - Sale Date
- **Results:**
  - Short-term capital gains
  - Long-term capital gains
  - Tax applicable
  - Net gain after tax
  - Tax efficiency percentage

**H. PDF Export**
- Generates PDF report with:
  - Portfolio summary
  - Holdings breakdown
  - Charts and visualizations
  - Recommendations
  - Generated with user name (Satyam)
  - Auto-dated

#### Data Flow
1. User adds holding via form
2. Data stored in local state + backend
3. Portfolio analysis calculates metrics
4. Charts update in real-time
5. Tax calculations performed on demand

---

### **4. COMPANIES PAGE (/companies)**
**File:** `client/src/pages/companies.tsx` (510 lines)

#### Purpose
Browse and search database of 231+ NSE-listed companies. View detailed analysis, financials, SWOT.

#### Key Containers & Sections

**A. Search & Filter Section**
- Search bar: Real-time filtering of 231+ companies
- Auto-complete with company name/symbol
- Smart search: Single match auto-navigates to detail page
- Filter options: Sector, risk level, rating

**B. Company Cards Grid**
- Displays company listings in responsive grid
- Each card shows:
  - **Company Name & Ticker**
  - **Logo/Icon**
  - **Current Price (₹)**
  - **Price Change (% + ₹)**
  - **Sentiment Indicator (emoji):** 📈 Positive, 📉 Negative, 🟡 Neutral
  - **Sector Tag**
  - **Investment Rating:** ⭐⭐⭐⭐⭐ (1-5 stars)
  - **Risk Level:** Low (green), Medium (yellow), High (red)
  - **Quick Stats:** PE Ratio, Market Cap

**C. Company Detail Modal**
- Opens on card click
- Contains tabs:
  - **Overview:** Company description, key metrics, sentiment
  - **Fundamentals:** PE, PB, ROE, ROCE, Debt-to-Equity, Dividend Yield
  - **SWOT Analysis:** Strengths, Weaknesses, Opportunities, Threats
  - **Business Segments:** Revenue breakdown by segment
  - **Financials:** Quarterly results, revenue trend
  - **News & Sentiment:** Latest news with sentiment analysis
  - **Valuation:** Bear case, base case, bull case targets
  - **Leadership:** Key management team

**D. Stock Chart**
- 6-month price trend
- Volume bars below price chart
- Interactive tooltip
- Trend line overlay

**E. Investment Recommendation Card**
- AI-generated recommendation (BUY/HOLD/SELL)
- Target price
- Upside/Downside potential
- Risk rating
- Time horizon

**F. Disclaimer**
- Prominent investment disclaimer
- Risk acknowledgment
- Data freshness indicator

---

### **5. BROKER PAGE (/broker)**
**File:** `client/src/pages/broker.tsx` (760 lines)

#### Purpose
Connect to Indian brokers (Zerodha, Upstox, AngelOne). View real portfolio and reallocate based on AI recommendations.

#### Key Containers & Sections

**A. Broker Selection**
- **Broker Cards (3 options):**
  1. **Zerodha:** Logo (bold "Z" in orange gradient), CTA button
  2. **Upstox:** Logo, CTA button
  3. **AngelOne:** Logo, CTA button
- Each card shows:
  - Broker name
  - Key features
  - User count / popularity
  - Connect button with animation

**B. Portfolio Overview (Connected Broker)**
- **Summary Stats:**
  - Total Portfolio Value
  - Total Invested
  - Total Returns (₹ + %)
  - Return Percentage
- **Current Allocation Pie Chart:**
  - IT Services (purple)
  - Banking (cyan)
  - Energy (orange)
  - Others (pink)

**C. Holdings Table**
- Displays all broker holdings:
  - Company symbol
  - Full company name
  - Number of shares
  - Current price per share
  - Total value
  - Allocation % in portfolio
  - Price change %

**D. AI Reallocation Engine**
- **Reallocate Now Button:**
  - On click: Shows 2.5-second loading animation
  - "Agent is Analyzing..." message
  - Rotating robot emoji
  - Pulsing status indicators
  - After 2.5s: Shows new allocation

**E. Sector Allocation Comparison**
- **Before Reallocation (Current):**
  - IT: 32%
  - Banking: 28%
  - Energy: 18%
  - Others: 22%
- **After Reallocation (AI Recommended):**
  - Different percentages based on market analysis
  - Visual bars showing difference
  - Rebalancing suggestions with explanations

**F. Projected Returns Chart**
- **Bar Chart:** Comparing projections
- **X-Axis:** 1 Year, 5 Years, 10 Years
- **Y-Axis:** Projected returns (₹)
- **Two bars per period:** Current allocation vs. AI allocation
- Shows potential gains from reallocation

**G. Instrument Allocation**
- Pie chart showing:
  - Stocks: 68%
  - Mutual Funds: 20%
  - Bonds: 8%
  - Cash: 4%

**H. Action Buttons**
- "Apply Reallocation" - Executes broker order (mock)
- "Compare Brokers" - Open broker comparison
- "Export Report" - Generate PDF with analysis

#### Features
- Real broker data connection (mock in demo)
- OAuth-based authentication
- Automatic portfolio sync
- Real-time price updates

---

### **6. EMOTIONAL DNA PAGE (/emotional-dna)**
**File:** `client/src/pages/emotional-dna/` (Multiple components)

#### Purpose
User emotional profiling system. Tracks emotional patterns, generates insights, provides personalized recommendations.

#### Key Containers & Sections

**A. Live Processing Screen**
- Shows before user sees insights
- Real-time progress animation
- "Analyzing your emotional DNA..." message
- Rotating neural network visualization
- Progress bar (0-100%)
- After 3 seconds: Transitions to results

**B. Emotional Profile Header**
- User name (Satyam)
- Analysis date
- Stability Score (0-100): Large, color-coded display
- Overall emotional state emoji
- Risk profile assessment

**C. 5 Key Emotional Patterns**
Each pattern shows:
- **Pattern Name:** FOMO, Fear, Panic, Greed, Freeze
- **Severity Gauge:** 0-100 scale with color gradient
- **Definition:** What this emotion means in investing
- **Trigger Events:** What situations trigger this
- **Behavioral Impact:** How it affects decisions
- **Mitigation Strategies:** 3-5 practical tips
- **Real Example:** Scenario showing this emotion
- **Recommendation:** How to counter this pattern

**D. Emotional Timeline**
- Vertical timeline showing 19 emotional events
- Date of each event
- Event description
- Emotion triggered
- Market condition at time
- Impact on portfolio (if any)

**E. Stability Score Card**
- Large circular gauge (0-100)
- Color: Green (high), Yellow (medium), Red (low)
- Interpretation of score
- Trends (improving/declining)
- Comparison to average investor

**F. Risk Assessment Matrix**
- Portfolio risk vs. Emotional risk
- Shows if user taking appropriate risk for emotions
- Mismatch alerts with recommendations

**G. Emotional Dashboard**
- Pie chart: Distribution of emotional events
- Line chart: Emotion trend over time
- Heat map: Emotion intensity by month

**H. Actionable Recommendations**
- Top 3 personalized recommendations
- Auto-correction toggle (activates SafeMode)
- Discipline score
- Progress tracking

**I. PDF Export**
- Downloads complete emotional profile
- Includes all charts, patterns, recommendations
- Dated and personalized (Satyam)

#### SafeMode Features
- Auto-correction toggle ON/OFF
- When ON: Blocks impulsive trades during high-emotion periods
- Notifies user of emotional triggers
- Provides cooling-off period
- Alternative recommendations

---

### **7. GAME PAGE (/game)**
**File:** `client/src/pages/game.tsx` (exports from game/RealDataGamePage)

#### Purpose
Emotional Market Labyrinth game - 35-second fast-paced game teaching market psychology.

#### Key Containers & Sections

**A. Game Menu**
- Title: "Emotional Market Labyrinth"
- Game description
- Difficulty selector (Easy/Medium/Hard/Expert)
- Start Game button
- Instructions

**B. Game Arena**
- **Canvas Area:**
  - Size: Full screen minus navbar
  - Background: Animated gradient with particles
  - Real-time market data visualization

**C. Player Character**
- Avatar at bottom center
- Moves left/right with arrow keys or A/D
- Animated rotation on direction change
- Glowing effect

**D. Falling Tiles (Objects)**
- **Asset Tiles:**
  - Green (Stability): +100 points
  - Blue (Growth): +200 points
  - Red (Volatility): +50 points
  - Orange (Opportunity): +150 points
- **Liability Tiles:**
  - Dark Red (Panic): -50 points, costs 1 life
  - Purple (Greed): -100 points
  - Black (Freeze): -30 points, stun effect

**E. Game UI Overlay**
- Top left: Score display (real-time)
- Top right: Lives remaining (❤️)
- Center-top: Level indicator
- Timer (35 seconds)
- Combo counter (consecutive catches)
- Bonus multiplier

**F. Market Conditions Display**
- Shows live market signals:
  - Current price
  - Volatility
  - Sentiment score
  - Volume
- Colors reflect market health

**G. Coaching Feedback**
- Real-time feedback on catches
- "Great catch - Asset!" or "Avoided panic!"
- Streak notifications
- Milestone achievements

**H. Game Over Screen**
- Final score
- Level reached
- Accuracy percentage
- Best streak
- Emotional patterns identified
- Leaderboard (mock)
- Replay button
- Share score option

**I. Results Integration**
- Game results automatically integrate with Emotional DNA
- Updates user's emotional profile
- Identifies patterns shown during gameplay
- Generates personalized tips based on game performance

#### Game Mechanics
- **Tile Generation:** Priority-based rules
  - High volatility → more volatility tiles
  - Positive sentiment → more asset tiles
  - Market crash → panic tiles flood screen
- **Difficulty Scaling:** Based on score
  - Score 0-500: Easy (slower, fewer obstacles)
  - Score 500-1500: Medium
  - Score 1500-3000: Hard
  - Score 3000+: Expert (very fast, dense)
- **PowerUps:** Occasional special tiles
  - Shield: Protect from 1 liability
  - 2x Multiplier: Double points for 5 seconds
  - Slow Motion: Tiles fall slower for 3 seconds

---

### **8. LEARN PAGE (/learn) - WEALTH ASCENSION™**
**File:** `client/src/pages/learn.tsx` (234 lines)

#### Purpose
Educational game teaching financial literacy through gameplay. Players build wealth by catching assets and avoiding liabilities.

#### Key Containers & Sections

**A. Navigation Header (Sticky)**
- Back arrow to home
- Game title: "WEALTH ASCENSION™️"
- During gameplay: Real-time score, lives, level display

**B. Game Menu Screen**
- **Hero Section:**
  - Large title: "WEALTH ASCENSION™️"
  - Subtitle: "Rise Above The Financial Chaos"
  - Description: Game overview
  - Large "START" button with rocket emoji

- **Educational Sections (Scrollable):**
  1. **Game Philosophy**
     - Why financial literacy matters
     - Core concept: Making vs. Keeping wealth
     - Quote: "Making money is not the challenge. Keeping it and growing it wisely is."
  
  2. **Gameplay Objectives**
     - Build strongest portfolio
     - Maximize net worth
     - Survive longest
  
  3. **Asset System**
     - 5 asset types with point values
     - Asset descriptions and meanings
     - Collection strategy
  
  4. **Liability System**
     - 2 liability types with penalties
     - What each represents
     - Avoidance strategy
  
  5. **Difficulty Scaling**
     - Levels 1-5 progression
     - What changes at each level
     - Speed and frequency increases

**C. Game Arena (Canvas)**
- **Background:**
  - Dark purple to black gradient
  - Animated particles (stars, glows)
  - Responsive to game state

- **Player (Rocket):**
  - Orange rocket sprite
  - Positioned at bottom center
  - Controlled with arrow keys or A/D
  - Glowing aura effect

- **Falling Objects (DOM-based):**
  - **Asset Emojis with Images:**
    - 🪙 Gold (shiny_gold_coin_asset.png): +20 pts
    - 💎 Mutual Fund (cyan_glowing_diamond_asset.png): +30 pts
    - 📈 Stock (purple_stock_chart_asset.png): +50 pts
    - 🏠 Real Estate (real_estate_house_asset.png): +70 pts
    - 💡 IP (purple_lightbulb_ip_asset.png): +200 pts
  
  - **Liability Emojis:**
    - 💳 Credit Card Debt (red_credit_card_debt_asset.png): -1 life
    - 🛍️ Impulse Purchase (red_shopping_bag_liability.png): -100 pts

- **Visual Effects:**
  - Rotating 3D effect on falling objects
  - Glowing auras on assets
  - Collision detection (visual feedback)
  - Score popup on catch
  - Life loss animation on hit

**D. Game UI Overlay**
- **Top-left:** 
  - Score: ₹{score × 100}
  - Lives: {number} ❤️
  - Level: {current_level}
- **Top-right:** Status messages
- **Color Coded:**
  - Green: Successful catches
  - Red: Missed liabilities
  - Cyan: Score milestones

**E. Game Over Modal**
- **Results:**
  - "GAME OVER" title
  - Final Score
  - Level Reached
  - Wealth Ascended (₹)
- **Buttons:**
  - 🔄 Play Again
  - ← Back to Menu
- **Animations:** Scale and fade effects

#### Gameplay Loop
1. Player starts at level 1
2. Objects fall from top at increasing speeds
3. Catch assets (get points) / Avoid liabilities (lose lives)
4. Difficulty increases every 200 points
5. Game ends when lives reach 0
6. Results displayed with analysis

#### Educational Value
- Teaches asset types and their meanings
- Shows liability consequences
- Rewards discipline and strategic thinking
- Punishes panic (like real markets)
- Demonstrates compound benefits (catching more = higher multiplier)

---

### **9. LANDING PAGE (/landing)**
**File:** `client/src/pages/air-landing.tsx` (1098 lines)

#### 12-Section Comprehensive Landing Page

**Section 1: Hero**
- Headline: "Invest Smarter. Stay Emotionless."
- Subheading: Vision statement
- CTA: "Get Started" button
- Hero image/animation

**Section 2: What is A.I.R**
- Platform introduction
- Problem statement
- Solution overview

**Section 3: The A.I.R. Brain System**
- 3-column layout: Input → Processing → Output
- Feature cards with icons

**Section 4: Live Market Emotion Board**
- 6 sectors with emotional indicators

**Section 5: Why A.I.R**
- 3-4 key problems solved
- Pain points addressed

**Section 6: How A.I.R Works**
- 3-step process visualization

**Section 7: Meet Your AI Agent**
- Chat interface preview

**Section 8: Portfolio Analyzer**
- Metrics display

**Section 9: Market Simulator**
- Interactive Fear/Greed slider

**Section 10: Connect Your Broker**
- Broker integration cards

**Section 11: AutoPilot Feature**
- Auto-correction system

**Section 12: Final CTA + Footer**
- Multiple action buttons
- Links and information

---

## 🔧 COMPONENT LIBRARY

### Reusable Components

**1. MainNavBar**
- Sticky navigation across all pages
- Links: Market, Portfolio, Broker, Companies, Emotional DNA, Game, Learn
- Responsive hamburger menu
- Logo with gradient

**2. FloatingParticles**
- Animated particle background
- Used on multiple pages
- Customizable colors and speed

**3. PortfolioAllocationGraph**
- Pie chart for portfolio allocation
- Interactive tooltips
- Color-coded by holding

**4. AnimatedStockAllocation**
- Animated bar chart for sector allocation
- Real-time updates
- Visual transitions

**5. CompanyAnalysisCard**
- Displays company profile
- SWOT analysis
- Valuation details
- Investment recommendation

**6. NeuralNetworkViz**
- 3D neural network visualization
- Shows data flow
- Animated nodes and connections

**7. BrokerLogos**
- Zerodha, Upstox, AngelOne logos
- Animated hover effects
- Integration buttons

---

## 🎨 DESIGN SYSTEM

### Color Palette
```
Primary Colors:
- Dark Purple: #0E021A
- Medium Purple: #1A093E
- Deep Navy: #120829

Accent Colors:
- Cyan: #00D4FF
- Blue: #0084FF
- Purple: #8B5CF6

Status Colors:
- Positive/Green: #00FF00
- Negative/Red: #FF0000
- Warning/Orange: #FF6B35
- Info/Yellow: #FFD700

Glass Effects:
- Background: rgba(0, 0, 0, 0.5)
- Border: rgba(255, 255, 255, 0.1)
```

### Typography
- Font Family: Poppins
- Headings: 600 weight (bold)
- Body: 400 weight (regular)
- Sizes: 24px (h1), 20px (h2), 16px (body), 12px (small)

### Spacing
- Padding: 4px, 8px, 16px, 24px, 32px
- Margins: Same as padding
- Gap (flex): 8px, 16px, 24px

### Animations
- Fade In/Out: 0.3-0.6s
- Slide: 0.4-0.8s
- Scale: 0.3-0.5s
- Stagger children: 0.1s delay

---

## 🔄 DATA FLOW & ARCHITECTURE

### Application Flow
```
User → Home Page
        ↓
   Choose Action
   ├→ View Market → Market Page
   ├→ Manage Portfolio → Portfolio Page
   ├→ View Companies → Companies Page
   ├→ Connect Broker → Broker Page
   ├→ Check Emotions → Emotional DNA Page
   ├→ Play Game → Game Page
   └→ Learn → Wealth Ascension Game

Each Page → Component Library → Recharts/Visualizations
         → Real-time Data from Backend API
         → State Management (React Hooks)
         → Database (PostgreSQL)
```

### State Management
- React hooks (useState, useContext, useRef)
- React Query for server state
- Local state for UI interactions
- Refs for game canvas and animations

### API Endpoints
- `/api/market/enhanced` - Market data
- `/api/companies` - Company database (231+)
- `/api/portfolio` - Portfolio analysis
- `/api/emotional-dna` - Emotional profile
- `/api/tax-calculator` - Tax calculations
- `/api/broker/...` - Broker integration

### Database Schema
- Companies table (231+ NSE-listed)
- User profiles
- Portfolio holdings
- Emotional events
- Game scores
- Broker connections

---

## 📊 INTERACTION FLOWS

### User Journey: New Investor
1. Land on Home page
2. Read overview and features
3. Navigate to Companies page
4. Search and view company analysis
5. View Market page for context
6. Play Wealth Ascension game to learn
7. Check Emotional DNA for self-awareness
8. Create Portfolio
9. Get AI recommendations
10. Connect Broker for live trading

### User Journey: Emotional Analysis
1. Open Emotional DNA page
2. Wait for live processing animation
3. Receive emotional profile
4. Review 5 key patterns
5. Explore timeline of events
6. Enable SafeMode auto-correction
7. Get personalized recommendations
8. Export PDF report

### User Journey: Game Learning
1. Access Learn page (Wealth Ascension)
2. Read game philosophy and rules
3. Click START button
4. Play 35-second game
5. Catch assets, avoid liabilities
6. View game over stats
7. Play again with learned strategy

---

## 📈 METRICS & TRACKING

### Portfolio Metrics
- Total Value
- Total Return (₹ + %)
- Individual holding performance
- Sector allocation
- Risk-adjusted returns

### Emotional Metrics
- Stability Score (0-100)
- 5 emotional pattern intensities
- Trigger event frequency
- Recovery time
- Discipline score

### Game Metrics
- Final score
- Level reached
- Accuracy percentage
- Streak record
- Objects caught
- Liabilities avoided
- Emotional patterns identified

---

## 🔐 SECURITY & VALIDATION

- Input validation via Zod schemas
- Secure broker authentication (OAuth mock)
- Password hashing (backend)
- Session management with cookies
- CSRF protection
- Rate limiting on API endpoints
- Error boundaries for graceful failures

---

## 🚀 DEPLOYMENT READY

- Responsive design (mobile-first)
- Progressive enhancement
- Code splitting with dynamic imports
- Optimized bundle size
- SEO-friendly meta tags
- Performance optimized (60fps animations)
- Accessibility (ARIA labels, semantic HTML)
- Cross-browser compatible

---

**Last Updated:** December 1, 2025  
**Version:** 1.0 - Production Ready  
**Status:** Fully Functional Application with 8+ Pages and 20+ Components
