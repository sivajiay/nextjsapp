# Z API Voice Agent Dashboard

A modern Next.js dashboard for monitoring and managing AI voice agents with real-time analytics and Z API integration.

## 🚀 Features

- **Real-time Voice Agent Monitoring**: Track active AI voice agents and their performance
- **Call Analytics**: Monitor call history, duration, and costs
- **Z API Integration**: Seamless connection to your Z API FastAPI services
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **TypeScript Support**: Full type safety and better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid development

## 📊 Dashboard Components

- **Voice Agent Management**: Create and monitor AI voice agents
- **Call History**: Real-time call analytics with duration and costs
- **Statistics**: Active agents, total calls, average duration, costs
- **Phone Number Management**: Manage linked phone numbers
- **Voice Selection**: Choose from 11Labs, Azure, and other providers

## 🔌 Connected Z API Endpoints

✅ **Agents**: `GET/POST /api/v1/agents/` - Manage voice agents  
✅ **Calls**: `GET /api/v1/calls/` - Call history and analytics  
✅ **Voices**: `GET /api/v1/voices/` - Available voice providers  
✅ **Phone Numbers**: `GET /api/v1/phone-numbers/` - Phone number management

**Backend URL**: `https://zstream-339293333933.us-central1.run.app`

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or later) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- Your **FastAPI backend** running (optional for development)

## 🛠️ Installation

### Option 1: Clone from GitHub
```bash
git clone https://github.com/sivajiay/nextjsapp.git
cd nextjsapp
npm install
```

### Option 2: Local Development
1. **Install Node.js** (if not already installed):
   - Download from [nodejs.org](https://nodejs.org/)
   - Choose the LTS version
   - Restart VS Code after installation

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and configure your FastAPI URL.

## 🚀 Getting Started

1. **Development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **Connect to FastAPI**:
   Update the `FASTAPI_BASE_URL` in your `.env.local` file to point to your FastAPI service.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (connects to FastAPI)
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── dashboard/         # Dashboard-specific components
│   └── layout/            # Layout components
└── types/                 # TypeScript type definitions
```

## 🔌 FastAPI Integration

The dashboard connects to your FastAPI backend through Next.js API routes:

- **GET /api/agents** - Fetch all agents
- **POST /api/agents** - Create new agent
- **GET /api/stats** - Get dashboard statistics

Example FastAPI endpoint:
```python
@app.get("/agents")
async def get_agents():
    return [{"id": 1, "name": "Agent 1", "status": "active"}]
```

## 🎨 Customization

### Colors and Theming
Edit `tailwind.config.js` to customize colors:
```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color-here',
      }
    }
  }
}
```

### Adding New Components
1. Create component in `src/components/`
2. Export from the component file
3. Import and use in your pages

## 📱 Responsive Design

The dashboard is fully responsive:
- **Desktop**: Full sidebar navigation
- **Tablet**: Collapsible sidebar
- **Mobile**: Overlay sidebar

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Structure Guidelines

1. **Components**: Keep components small and focused
2. **Types**: Define TypeScript interfaces for all data
3. **API Routes**: Use for backend integration only
4. **Styling**: Use Tailwind classes, avoid custom CSS

## 🚢 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Manual Deployment
```bash
npm run build
npm start
```

## 🔒 Environment Variables

Create `.env.local`:
```
FASTAPI_BASE_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=AI Agent Dashboard
```

## 🤝 Next.js Key Concepts

As a backend developer, here are the key Next.js concepts:

### 1. App Router (New in Next.js 13+)
- **File-based routing**: Each folder in `app/` becomes a route
- **layout.tsx**: Shared layout for all pages
- **page.tsx**: The actual page component

### 2. Server vs Client Components
- **Server Components** (default): Render on server, better performance
- **Client Components** (`'use client'`): Interactive, run in browser

### 3. API Routes
- Similar to FastAPI endpoints
- Located in `app/api/`
- Support GET, POST, PUT, DELETE methods

### 4. Built-in Features
- **Image optimization**: `next/image`
- **Font optimization**: `next/font`
- **SEO**: Built-in meta tags and sitemap

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🐛 Troubleshooting

### Common Issues

1. **Node.js not found**: Install Node.js and restart VS Code
2. **Port 3000 in use**: Change port with `npm run dev -- -p 3001`
3. **FastAPI connection**: Check your backend URL in `.env.local`

## 📝 License

This project is licensed under the MIT License.

---

**Happy coding! 🚀**