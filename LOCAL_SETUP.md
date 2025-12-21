# A.I.R. - Local Installation Guide

## Prerequisites

Before installing A.I.R. locally, ensure you have the following installed on your machine:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** (optional, for cloning) - [Download](https://git-scm.com/)

Verify installations by running:
```bash
node --version
npm --version
psql --version
```

---

## Step 1: Clone or Download the Project

### Option A: Using Git (Recommended)
```bash
git clone <your-repo-url> air-platform
cd air-platform
```

### Option B: Download ZIP
1. Download the project as ZIP
2. Extract it to your desired location
3. Open terminal in the extracted folder

---

## Step 2: Install Dependencies

```bash
# Install all npm packages
npm install
```

This will install both frontend and backend dependencies (specified in `package.json`).

---

## Step 3: Database Setup

### 1. Create PostgreSQL Database

Open PostgreSQL command line (psql) or use a GUI tool like pgAdmin:

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE air_platform;

-- Create user (optional but recommended)
CREATE USER air_user WITH PASSWORD 'your_secure_password';
ALTER ROLE air_user SET client_encoding TO 'utf8';
ALTER ROLE air_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE air_user SET default_transaction_deferrable TO on;
ALTER ROLE air_user SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE air_platform TO air_user;

-- Exit psql
\q
```

### 2. Set Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database Configuration
DATABASE_URL="postgresql://air_user:your_secure_password@localhost:5432/air_platform"

# Or if using default postgres user:
DATABASE_URL="postgresql://postgres:your_postgres_password@localhost:5432/air_platform"

# Server Configuration
NODE_ENV=development
PORT=5000

# Frontend Configuration (for local development)
VITE_API_URL=http://localhost:5000
```

---

## Step 4: Initialize Database Schema

Run database migrations using Drizzle ORM:

```bash
# Generate migrations (if needed)
npm run db:generate

# Run migrations
npm run db:migrate

# Push schema to database
npm run db:push
```

If these commands don't exist, manually create tables using SQL from `server/schema.ts` or contact support.

---

## Step 5: Start the Application

### Development Mode (Recommended)

```bash
npm run dev
```

This will:
- Start the backend server on `http://localhost:5000`
- Start the frontend dev server
- Enable hot-reloading for both frontend and backend
- Watch for file changes automatically

### Production Build

```bash
# Build frontend and backend
npm run build

# Start production server
npm start
```

---

## Step 6: Access the Application

Once running, open your browser and navigate to:

```
http://localhost:5000
```

You should see the A.I.R. landing page with all features:
- 🏠 Home/Landing Page
- 📊 Market Data
- 🧠 Emotional DNA Analysis
- 🎮 Wealth Ascension Game (/learn)
- 📋 Planner (/planner)
- 🏢 Companies Database
- 💬 Smart Chatbot
- 🎯 And more...

---

## Troubleshooting

### Issue: "Cannot find module" errors
**Solution:** Run `npm install` again to ensure all dependencies are installed.

```bash
npm install
```

### Issue: Database connection fails
**Solution:** Verify your `DATABASE_URL` in `.env.local`
- Ensure PostgreSQL is running
- Check username and password are correct
- Verify database exists: `psql -U postgres -l`

```bash
# Test connection
psql -U air_user -d air_platform -h localhost
```

### Issue: Port 5000 already in use
**Solution:** Either:
1. Kill the process using port 5000
2. Change PORT in `.env.local` to a different port (e.g., 3000)

```bash
# Find process on port 5000
lsof -i :5000

# Kill process (macOS/Linux)
kill -9 <PID>

# On Windows, use Task Manager or:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: HMR (Hot Module Reload) not working
**Solution:** The dev server may need CORS configuration. Check `vite.config.ts` has `allowedHosts: true`.

### Issue: Game page not loading (/learn)
**Solution:** Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete) and refresh.

---

## Project Structure

```
air-platform/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── pages/         # Page components (/learn, /planner, etc)
│   │   ├── components/    # Reusable UI components
│   │   ├── App.tsx        # Main app component
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                # Backend Express app
│   ├── index.ts          # Server entry point
│   ├── schema.ts         # Database schema
│   ├── mockData.ts       # Sample data
│   └── routes/           # API routes
├── public/               # Static assets
├── .env.local           # Environment variables (create this)
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript config
└── package.json         # Root package config
```

---

## Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot-reload

# Build
npm run build            # Build frontend and backend
npm start               # Start production server

# Database (if available)
npm run db:generate     # Generate migrations
npm run db:migrate      # Run migrations
npm run db:push         # Push schema to database

# Other
npm run lint            # Lint code (if configured)
npm run type-check      # Check TypeScript types
```

---

## Platform-Specific Notes

### macOS
- PostgreSQL can be installed via Homebrew: `brew install postgresql`
- Start/stop PostgreSQL: `brew services start postgresql`

### Windows
- Use PostgreSQL installer or WSL
- May need to add Node.js to PATH environment variables
- Use Command Prompt or PowerShell (Admin) for installation

### Linux
- Install via package manager: `sudo apt-get install postgresql nodejs npm`
- Ensure PostgreSQL service is running: `sudo systemctl start postgresql`

---

## Next Steps

After successful installation:

1. **Explore the Dashboard** - Navigate through all pages
2. **Play the Game** - Visit `/learn` for Wealth Ascension
3. **Check Companies** - Browse 300+ NSE-listed companies
4. **Try the Planner** - Use the `/planner` page for portfolio management
5. **Read Documentation** - Check `APPLICATION_GUIDE.md` for detailed feature info

---

## Support & Issues

If you encounter any issues:
1. Check the troubleshooting section above
2. Review logs in terminal output
3. Clear browser cache and restart server
4. Ensure all environment variables are set correctly
5. Verify PostgreSQL is running and database exists

---

## Performance Tips

- **Fast Rebuild:** Use `npm run dev` instead of `npm start` during development
- **Clear Cache:** Run `npm cache clean --force` if experiencing persistent issues
- **Monitor Logs:** Keep terminal visible to catch any errors
- **Use DevTools:** Open browser DevTools (F12) to debug frontend issues

---

## Security Notes

⚠️ **For Development Only:**
- Never commit `.env.local` to version control
- Don't use default PostgreSQL passwords in production
- Use strong, unique passwords for database user
- Regenerate API keys periodically
- Enable HTTPS in production

---

Enjoy using A.I.R. locally! 🚀
