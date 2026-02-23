# IGNITZ QuestionForge - Interactive UI Frontend

## 🎨 Features

### Dashboard Page (Exact UI Match)
- ✅ **Left Illustration**: Animated lightbulb with "Unlock Your Dream Job" message
- ✅ **Center Form**: Clean upload interface with textarea and dropdown
- ✅ **Right Illustration**: Robot with target and sticky note
- ✅ **Animations**: Floating, pulsing, and glowing effects
- ✅ **Interactive Button**: Scale effects on hover/click

### Results Page
- ✅ Real backend data only (no hardcoded questions)
- ✅ Questions from Database section
- ✅ AI Suggested Questions section
- ✅ Show/Hide Answer toggles
- ✅ Color-coded category badges

## 🚀 Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

## 📋 Prerequisites

### 1. Backend Running
```bash
cd backend
uvicorn main:app --reload
```

### 2. Database Seeded
```bash
cd vector-db
python seed_large.py
```

### 3. Verify Backend
```bash
curl http://localhost:8000/api/stats
# Should show: "vectors_count": 100+
```

## 🎯 UI Elements

### Left Panel
- Animated lightbulb with rays
- "Unlock Your Dream Job!" heading
- Floating animation (3s loop)
- Sparkling stars effect

### Right Panel
- Robot illustration with happy face
- Target/bullseye graphic
- Book in robot's hand
- Sticky note with handwritten style text
- "Get Ready to Impress!" heading

### Center Form
- Large textarea for job description
- Dropdown with 3 recent job descriptions
- Orange "Generate Interview Questions" button
- Hover/click animations
- Loading spinner when processing

## 🎨 Design Elements

- **Primary Color**: Orange (#EA580C)
- **Accent Colors**: Yellow (#FDE68A), Blue (#1E3A8A)
- **Fonts**: System fonts with Comic Sans for sticky note
- **Animations**: Float, pulse, ping, scale
- **Shadows**: Multi-level depth
- **Borders**: Rounded corners (rounded-xl, rounded-2xl)

## 📱 Responsive Design

- Desktop (lg): 3-column layout with illustrations
- Tablet/Mobile: Center form only, illustrations hidden

## 🔧 Tech Stack

- Next.js 14.1.0
- React 18
- TypeScript
- Tailwind CSS
- Lucide React Icons
- Axios

## 📂 Project Structure

```
ignitz-final/
├── components/
│   └── Navbar.tsx          # Header with logo and navigation
├── pages/
│   ├── index.tsx           # Dashboard with illustrations
│   ├── results.tsx         # Questions results page
│   └── _app.tsx            # App wrapper
├── styles/
│   └── globals.css         # Global styles + animations
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── .env.example
```

## ⚡ Animations

### Float Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
```

### Button Hover
- Scale up: 1.02
- Shadow increase
- Color darken

### Loading Spinner
- 360° rotation
- 0.8s duration
- Infinite loop

## 🎭 Interactive Elements

1. **Lightbulb**: Pulsing stars around it
2. **Robot**: Sparkles animate around it
3. **Button**: Scales and shadows on hover
4. **Form**: Focus rings on inputs
5. **Textarea**: Auto-resize disabled for consistency

## 🌟 Exact UI Match

The dashboard matches your uploaded image:
- ✅ Same layout (3-column grid)
- ✅ Same illustrations (lightbulb + robot)
- ✅ Same colors (orange theme)
- ✅ Same text and messaging
- ✅ Same button style
- ✅ Same sticky note design
- ✅ Same animations

## 🔗 Backend Integration

The form calls:
```typescript
POST http://localhost:8000/api/query
{
  "job_description": "...",
  "experience_level": "mid",
  "top_k": 20
}
```

On success, redirects to `/results` page.

## 🎨 Color Palette

| Element | Color | Hex |
|---|---|---|
| Primary Orange | bg-orange-600 | #EA580C |
| Hover Orange | bg-orange-700 | #C2410C |
| Light Orange | bg-orange-100 | #FFEDD5 |
| Yellow Glow | bg-yellow-300 | #FCD34D |
| Robot Blue | bg-blue-900 | #1E3A8A |
| Sticky Note | bg-amber-100 | #FEF3C7 |

## 📝 Notes

- No hardcoded questions in Results page
- All data comes from backend
- Clear error messages if backend fails
- Loading states for better UX
- Fully typed with TypeScript
- Mobile-responsive design

## 🚀 Production Build

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node.js hosting platform.

---

**Built with ❤️ for IGNITZ QuestionForge**
