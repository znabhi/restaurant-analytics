```markdown
# Restaurant Analytics Dashboard Frontend

A Next.js 14 dashboard with interactive charts and responsive design for restaurant analytics.

## 🎨 Features

- Next.js 14 with App Router
- React 18 with TypeScript
- Tailwind CSS for styling
- Recharts for data visualization
- Responsive mobile-first design
- API integration with Axios
- Filtering and pagination
- Analytics charts and metrics

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Git

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/znabhi/restaurant-analytics.git
cd frontend

2. Install Dependencies


```bash
npm install
# or
yarn install
```

3. Set Up Environment Variables

Create a `.env.local` file in the root directory and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

4. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
frontend/
├── app/
│   ├── (pages)
│   │   ├── page.tsx           # Home/Dashboard page
│   │   ├── analytics/
│   │   │   └── [id]/page.tsx  # Analytics page
│   │   └── top-restaurants/
│   │       └── page.tsx       # Top restaurants page
│   └── layout.tsx             # Root layout
├── components/
│   ├── Charts.tsx             # Recharts components
│   ├── Filters.tsx            # Filter components
│   ├── RestaurantCard.tsx     # Restaurant card
│   └── Navigation.tsx         # Navigation bar
├── lib/
│   └── api.ts                 # API service layer
└── public/                    # Static assets
