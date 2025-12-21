# A.I.R. - Autonomous Investment Reagent

## Overview
A.I.R. (Autonomous Investment Reagent) is an emotion-driven financial intelligence platform designed to help investors understand and mitigate emotional biases in their decision-making. It combines sophisticated emotional analysis with real-time market data and gamified learning. The platform's core mission is to improve investor decision-making through science-backed emotional profiling and interactive gameplay, empowering users with greater self-awareness and control over their investment behaviors.

## User Preferences
- Personalized with name **"Satyam"**
- PDF exports auto-dated with investor name
- Real market data (no mock data for trading context)
- Fast-paced game mechanics (35s rounds)
- Immediate feedback and coaching
- Neon/sci-fi aesthetic preferred
- Use genuine specific icons (not generic AI emojis)
- Responsive design with smooth animations on all pages

## System Architecture

### UI/UX Decisions
The frontend utilizes React 18 with TypeScript, styled with TailwindCSS and Framer Motion for dynamic animations. A distinct "Neon Theme" is employed, featuring purple/cyan gradients and glassmorphism effects for a modern, sci-fi aesthetic. The design is responsive and mobile-first, incorporating a hamburger navigation menu. Visual enhancements include animated particles, glowing orbs, text glow effects, and interactive elements optimized for a smooth 60fps performance.

### Landing Page (/landing) - REDESIGNED
Comprehensive 12-section landing page describing A.I.R's capabilities:

1. **Hero Section** - "Invest Smarter. Stay Emotionless." with CTA
2. **What is A.I.R** - Platform introduction
3. **The A.I.R. Brain System** - 3-column layout (Emotion Input → Brain Processing → Market Output) with 3 feature cards
4. **Live Market Emotion Board** - 6 sectors with emotional indicators (🚀 Tech, 📈 Pharma, ⚠️ Auto, ⚡ Energy, 💰 Finance, 🏠 Real Estate)
5. **Why A.I.R** - Addresses investor pain points (panic selling, greedy buying, freeze during opportunities)
6. **How A.I.R Works** - 3-step process (Detect Emotion → Analyze Markets → Optimize Portfolio)
7. **Meet Your AI Agent** - Chat interface preview with sample prompts
8. **Portfolio Analyzer Preview** - Metrics display (Total Value, Risk Level, Stability)
9. **Market Simulator** - Fear/Greed Index slider with emotion events and portfolio impact
10. **Connect Your Broker** - Zerodha, Upstox, AngelOne integration cards
11. **Game-Changer: AutoPilot** - Auto-correction features with activation button
12. **Final CTA + Footer** - Closing message with 3 action buttons and comprehensive footer

**Design Features:**
- Dark purple gradient backgrounds (#0E021A → #1A093E → #120829)
- Poppins font family throughout (600 weight for headings)
- Genuine lucide-react icons (Brain, BarChart3, Target, Shield, etc.) - NO generic AI emojis
- Emoji indicators for specific concepts (emotions, sectors, metrics)
- Framer Motion animations: fade-in, slide-up, scale, rotate effects
- Responsive grid layouts (1-2 columns on mobile, 2-3 columns on tablet, 3-4 on desktop)
- Hover animations and interactive elements
- Glow effects on buttons and highlighted elements
- Staggered animation delays for visual flow

### Technical Implementations
- **Emotional DNA System:** Tracks 19 emotional events to identify 5 key patterns (FOMO, fear, panic, greed, freeze), generates personalized profiles, and provides PDF export capabilities. Includes an auto-correction toggle for bias management, a stability score, and an emotional timeline. The system now features a live processing screen with real-time progress animation before revealing insights.
- **Emotional Market Labyrinth Game:** A 35-second, fast-paced game integrating live market signals (price, volatility, sentiment, volume) to dynamically generate emotion-coded tiles (panic, FOMO, stability, etc.). It features real-time emotion detection, coaching feedback, and accuracy tracking, integrating results into the Emotional DNA profile. Tile generation rules are priority-based, mapping market conditions to specific emotion tiles.
- **Companies Database:** A comprehensive database of 231+ NSE-listed companies. Each profile includes fundamentals, SWOT analysis, business segments, key metrics, investment ratings, risk assessments, and price/sentiment data. An interactive interface allows for searching, filtering, and detailed viewing of company analyses. A smart search feature auto-opens detailed company profiles for single matches.
- **Smart Chatbot:** Features intelligent company recognition for all 231+ listed companies, automatically generating links to detailed analysis pages based on user queries. It also includes quick action buttons for popular companies and prominently displays an investment disclaimer on all company analysis pages.
- **Landing Page Enhancements:** Comprehensive 12-section design with smooth animations, responsive layouts, emoji indicators for sectors/emotions, genuine icons, and multiple CTAs. Includes market emotion simulation, broker integrations, and AutoPilot feature showcase.

### Feature Specifications
- **Emotional DNA:** Provides a Stability Score, identifies emotional patterns with explanations, offers practical tips, and includes a risk assessment card. Features an emotional timeline to track individual events. The page has been enhanced with beginner-friendly explanations and real-looking data.
- **Game Mechanics:** Tile generation rules are priority-based, mapping market conditions (e.g., `pctChange ≤ -2%` for panic tiles, `pctChange ≥ +1.2% AND socialScore > 60` for FOMO tiles) to specific emotion tiles.
- **Companies Database:** Each company card provides an overview, and clicking reveals a modal with deep analysis including leadership, quarterly results, beginner's guide, A.I.R. recommendations, news sentiment, and fundamentals.
- **Navigation:** A clear navigation bar includes links to Market, AIR Brain, AIR Brain Enhanced, Emotional DNA, Game, and Companies sections.
- **Landing Page:** Clear navigation, multiple CTAs, responsive design, smooth scroll animations, genuine icons, and comprehensive feature descriptions across 12 sections.

### System Design Choices
The system follows a client-server architecture. The server, built with Express.js and TypeScript, handles market data synchronization, game logic, emotional DNA calculations, and serves company data. Frontend logic in React manages UI rendering, user interaction, and data visualization. WebSocket support is integrated for real-time features. Landing page uses Framer Motion for smooth animations and responsive Tailwind layouts.

## Recent Changes (Nov 26, 2025)
- **Landing Page Redesign**: Complete rewrite with 12 comprehensive sections following user specifications
- **Design System**: Updated to use genuine lucide-react icons instead of generic AI emojis
- **Animations**: Added staggered fade-in, slide-up, scale, and rotate animations throughout
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop layouts
- **Emoji Integration**: Specific emotion/sector emojis for clear visual communication (🚀, 📈, ⚠️, ⚡, 💰, 🏠, etc.)
- **Color Consistency**: Maintained dark purple gradient theme with blue accents throughout
- **Interactive Elements**: Added hover effects, scale animations, and visual feedback on all interactive components

## External Dependencies
-   **PostgreSQL (Neon):** Primary database for application data.
-   **Express.js:** Backend web application framework.
-   **React 18 + TypeScript:** Frontend library and language.
-   **TailwindCSS + TailwindCSS Animate:** Utility-first CSS framework for styling and animations.
-   **Framer Motion:** Animation library for React with staggered animations.
-   **Recharts:** JavaScript charting library for data visualization.
-   **Wouter:** A minimalist React router.
-   **React Hook Form + Zod:** Form management and schema validation.
-   **Radix UI:** Unstyled component library for building accessible UI components.
-   **Drizzle ORM:** TypeScript ORM for database interaction.
-   **Lucide React:** Icon library for genuine, specific icons (no generic AI emojis).
-   **ws library:** For WebSocket support.
-   **NSE (Indian Stock Market):** Source of authentic, real-time market data.
