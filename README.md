# Fenix Studios Marketplace

A complete, premium FiveM digital marketplace built with Next.js, TypeScript, Tailwind CSS, and MySQL. Inspired by Fenix Studios, this is a production-ready platform for selling FiveM scripts, MLOs, and custom development services.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MySQL database
- npm or yarn

### Installation

```bash
# Clone the repository
cd fenix-studios-marketplace

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your database and API keys

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed the database (optional)
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
fenix-studios-marketplace/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   ├── products/               # Store pages
│   │   ├── page.tsx            # All products
│   │   └── [slug]/page.tsx     # Product detail
│   ├── cart/page.tsx           # Shopping cart
│   ├── checkout/page.tsx       # Checkout flow
│   ├── login/page.tsx          # Login page
│   ├── register/page.tsx       # Registration page
│   ├── profile/page.tsx        # User profile
│   ├── my-purchases/page.tsx   # Purchased products
│   ├── services/page.tsx       # Custom services
│   ├── support/page.tsx        # Support center
│   ├── docs/page.tsx           # Documentation portal
│   ├── feedback/page.tsx       # Customer reviews
│   ├── partners/page.tsx       # Partners page
│   ├── ytd-editor/page.tsx     # YTD Texture Editor
│   ├── terms/page.tsx          # Terms & Conditions
│   ├── privacy/page.tsx        # Privacy Policy
│   ├── contact/page.tsx        # Contact page
│   ├── not-found.tsx           # 404 page
│   ├── admin/                  # Admin dashboard
│   │   ├── layout.tsx          # Admin layout
│   │   ├── page.tsx            # Admin dashboard overview
│   │   ├── products/page.tsx   # Manage products
│   │   ├── orders/page.tsx     # Manage orders
│   │   ├── customers/page.tsx  # Manage customers
│   │   ├── reviews/page.tsx    # Manage reviews
│   │   ├── discounts/page.tsx  # Manage discounts
│   │   ├── tickets/page.tsx    # Manage support tickets
│   │   ├── partners/page.tsx   # Manage partners
│   │   ├── settings/page.tsx   # Settings
│   │   ├── homepage/page.tsx   # Manage homepage content
│   │   └── ...
│   └── api/                    # API routes
│       ├── auth/               # Authentication APIs
│       ├── products/           # Product APIs
│       ├── categories/         # Category APIs
│       ├── cart/               # Cart API
│       ├── orders/             # Order APIs
│       └── stripe/             # Stripe payment APIs
├── components/
│   ├── layout/                 # Navbar, Footer
│   ├── products/               # ProductCard
│   ├── ui/                     # Reusable UI components
│   └── ...
├── contexts/
│   └── auth-context.tsx        # Authentication context
├── hooks/
│   ├── use-cart.ts             # Shopping cart hook
│   └── use-toast.ts            # Toast notifications
├── lib/
│   ├── db.ts                   # Prisma client
│   ├── auth.ts                 # Authentication utilities
│   ├── utils.ts                # Helper functions
│   └── validations.ts          # Zod schemas
├── data/
│   └── products.ts             # Demo product data
├── types/
│   └── index.ts                # TypeScript types
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.js                 # Seed script
├── package.json
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── README.md
```

## 📄 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, featured products, top sellers, reviews, stats, FAQ, partners |
| Store | `/products` | All products with search, filters, sorting, pagination |
| Product Detail | `/products/[slug]` | Full product page with gallery, frameworks, related products |
| Cart | `/cart` | Shopping cart with discount codes, quantity management |
| Checkout | `/checkout` | Multi-step checkout with Stripe integration |
| Login | `/login` | User authentication |
| Register | `/register` | User registration |
| Profile | `/profile` | Account settings and preferences |
| My Purchases | `/my-purchases` | Purchased products with download links |
| Services | `/services` | Custom development services |
| Support | `/support` | Support center with FAQ and ticket categories |
| Documentation | `/docs` | Searchable documentation portal |
| Feedback | `/feedback` | Customer reviews and ratings |
| Partners | `/partners` | Partner logos and application |
| YTD Editor | `/ytd-editor` | Texture dictionary editor |
| Terms | `/terms` | Terms & Conditions |
| Privacy | `/privacy` | Privacy Policy |
| Contact | `/contact` | Contact page |
| 404 | `/404` | Error page |

## 🔧 Admin Dashboard

Access at `/admin` (requires admin role).

### Features

- **Dashboard Overview**: Revenue, orders, customers, products stats
- **Manage Products**: Add, edit, delete products
- **Manage Orders**: View and update order status
- **Manage Customers**: View customer accounts
- **Manage Reviews**: Moderate customer reviews
- **Manage Discounts**: Create and manage coupon codes
- **Manage Support Tickets**: View and respond to tickets
- **Manage Partners**: Manage partner listings
- **Homepage Content**: Edit homepage sections
- **Settings**: Store, payment, and OAuth configuration

## 💳 Payment Integration

The marketplace integrates with **Stripe** for real payment processing:

1. Configure your Stripe keys in `.env.local`
2. Create a Stripe Checkout session via `/api/stripe/checkout`
3. Handle webhooks at `/api/stripe/webhook`
4. Orders are confirmed only after successful payment

**Important**: This uses real Stripe payment integration. Do not simulate successful payments in production.

## 🔐 Authentication

- Email/password authentication with bcrypt hashing
- JWT-based sessions stored in httpOnly cookies
- OAuth ready for Discord and Cfx.re (configure in settings)
- Role-based access control (CUSTOMER, ADMIN, MODERATOR)

## 🛠️ Database

The project uses **Prisma ORM** with **MySQL**. Key models:

- `User` - Customers and administrators
- `Product` - Marketplace products with framework compatibility
- `Category` - Product categories
- `Order` & `OrderItem` - Customer orders
- `Purchase` - Purchased products with download links
- `CartItem` - Shopping cart items
- `Review` - Customer product reviews
- `SupportTicket` - Support tickets
- `Discount` - Coupon codes
- `Partner` - Partner listings
- `HomepageSection` - Admin-manageable homepage content

## 🎨 Design Features

- Premium dark gaming/technology aesthetic
- Responsive design (mobile, tablet, desktop)
- Sticky navigation bar
- Smooth animations and transitions
- Modern cards with rounded corners
- Gradient accent colors
- Loading states and toast notifications

## 📦 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:seed      # Seed demo data
npm run db:studio    # Open Prisma Studio
```

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | MySQL connection string |
| `NEXTAUTH_SECRET` | Session encryption secret |
| `NEXTAUTH_URL` | Application URL |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret |
| `TEBEX_SECRET_KEY` | Tebex secret key |
| `TEBEX_SERVER_ID` | Tebex server ID |
| `DISCORD_CLIENT_ID` | Discord OAuth client ID |
| `DISCORD_CLIENT_SECRET` | Discord OAuth client secret |
| `CFXRE_CLIENT_ID` | Cfx.re OAuth client ID |
| `CFXRE_CLIENT_SECRET` | Cfx.re OAuth client secret |
| `NEXT_PUBLIC_APP_URL` | Public app URL |
| `NEXT_PUBLIC_APP_NAME` | Application name |

## 📜 License

MIT License - see LICENSE file for details.

## 🤝 Support

For support, contact support@fenixstudios.example or open a ticket in the support center.
