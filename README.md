# Raksha - Multi-service Travel & Experiences Platform (Sri Lanka)

A comprehensive travel platform for Sri Lanka offering chauffeured cars, adventure activities, photographers, and curated tour packages. Built with Next.js 14, TypeScript, and MongoDB.

## 🚀 Features

### Core Services
- **Chauffeured Cars**: Luxury vehicles with professional drivers
- **Adventure Activities**: Hiking, rafting, safari, and more
- **Photographers**: Professional photography services
- **Tour Packages**: Curated itineraries and custom tour builder

### Platform Features
- **Multi-role Authentication**: Customer, Provider, Admin, Superadmin
- **Payment Integration**: PayHere (Sri Lanka) + Stripe fallback
- **Real-time Booking**: Availability calendar and instant booking
- **Review System**: Customer reviews and ratings
- **Messaging**: Customer-provider communication
- **Multi-language**: English, Sinhala, Tamil support
- **Responsive Design**: Mobile-first approach

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (Radix-based components)
- **React Hook Form** + **Zod** validation
- **TanStack Query** for data fetching

### Backend
- **Next.js API Routes**
- **MongoDB** with **Mongoose** ODM
- **NextAuth.js** for authentication
- **MongoDB Adapter** for session management

### Payments
- **PayHere.lk** (Primary - Sri Lanka)
- **Stripe** (Fallback)
- Custom payment adapter interface

### Additional Services
- **Mapbox** for maps and geocoding
- **UploadThing** for image uploads
- **Resend** for email notifications
- **Vercel Analytics** for tracking

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd raksha
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in the required environment variables in `.env.local`:

   ```env
   # Database
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/raksha?retryWrites=true&w=majority

   # NextAuth.js
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here

   # Google OAuth (optional)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret

   # PayHere (Sri Lanka)
   PAYHERE_MERCHANT_ID=your-payhere-merchant-id
   PAYHERE_SECRET=your-payhere-secret
   PAYHERE_SANDBOX=true

   # Stripe (fallback)
   STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
   STRIPE_SECRET_KEY=your-stripe-secret-key

   # Mapbox
   MAPBOX_ACCESS_TOKEN=your-mapbox-access-token
   NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your-mapbox-access-token

   # Email (Resend)
   RESEND_API_KEY=your-resend-api-key

   # UploadThing
   UPLOADTHING_SECRET=your-uploadthing-secret
   UPLOADTHING_APP_ID=your-uploadthing-app-id

   # Analytics
   VERCEL_ANALYTICS_ID=your-vercel-analytics-id
   ```

4. **Database Setup**
   
   Create a MongoDB Atlas cluster or use a local MongoDB instance. Update the `MONGODB_URI` in your `.env.local` file.

5. **Seed the Database**
   ```bash
   npm run seed
   ```

6. **Start Development Server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Schema

### Core Models
- **User**: Customer, provider, admin accounts
- **Provider**: Service provider profiles
- **Vehicle**: Car rental listings
- **Activity**: Adventure activity listings
- **Photographer**: Photography service profiles
- **TourPackage**: Pre-built tour packages
- **Booking**: All service bookings
- **Review**: Customer reviews and ratings
- **Payment**: Payment transactions
- **Availability**: Service availability calendar

### Key Features
- **Soft Delete**: All models support soft deletion
- **Indexing**: Optimized for search and performance
- **Validation**: Zod schemas for runtime validation
- **Relationships**: Proper foreign key relationships

## 🔐 Authentication & Authorization

### Roles
- **Customer**: Browse, book, manage bookings
- **Provider**: Manage listings, view bookings, earnings
- **Admin**: Moderate content, manage users
- **Superadmin**: System administration

### Authentication Methods
- **Email Magic Link** (Primary)
- **Google OAuth** (Optional)
- **MongoDB Session Storage**

## 💳 Payment Integration

### PayHere (Sri Lanka)
- Primary payment gateway for LKR
- Sandbox and production modes
- Webhook support for status updates

### Stripe (Fallback)
- International payment support
- Card payments
- Webhook verification

### Payment Features
- **Multi-currency**: LKR (primary), USD (fallback)
- **Refund Support**: Partial and full refunds
- **Webhook Handling**: Real-time status updates
- **Security**: Signature verification

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/signout` - Sign out
- `GET /api/auth/session` - Get session

### Services
- `GET /api/cars` - List vehicles
- `GET /api/cars/[id]` - Get vehicle details
- `GET /api/activities` - List activities
- `GET /api/photographers` - List photographers
- `GET /api/tours` - List tour packages

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - List user bookings
- `PUT /api/bookings/[id]` - Update booking
- `DELETE /api/bookings/[id]` - Cancel booking

### Payments
- `POST /api/payments/create` - Create payment
- `POST /api/payments/webhook` - Handle webhooks
- `POST /api/payments/refund` - Process refund

## 🎨 UI Components

### Built with shadcn/ui
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG AA compliant
- **Dark Mode**: Built-in theme support
- **Customizable**: Easy to modify and extend

### Key Components
- **SearchTabs**: Service category navigation
- **VehicleCard**: Vehicle listing cards
- **ActivityCard**: Activity listing cards
- **PhotographerCard**: Photographer profiles
- **TourCard**: Tour package cards
- **BookingWidget**: Booking interface
- **DateRangePicker**: Date selection
- **PriceBreakdown**: Pricing details

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```env
NEXTAUTH_URL=https://your-domain.com
MONGODB_URI=your-production-mongodb-uri
PAYHERE_SANDBOX=false
# ... other production values
```

## 📱 Mobile Support

- **Responsive Design**: Works on all screen sizes
- **Touch Optimized**: Mobile-friendly interactions
- **Progressive Web App**: Installable on mobile devices
- **Offline Support**: Basic offline functionality

## 🔧 Development

### Project Structure
```
raksha/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── cards/          # Service cards
│   │   └── layout/         # Layout components
│   ├── lib/                # Utility functions
│   │   ├── auth.ts         # Authentication config
│   │   ├── mongodb.ts      # Database connection
│   │   └── payments/       # Payment adapters
│   └── models/             # Mongoose models
├── scripts/
│   └── seed.ts             # Database seeding
└── public/                 # Static assets
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

## 🧪 Testing

### Test Coverage
- **Unit Tests**: Utility functions and components
- **Integration Tests**: API endpoints
- **E2E Tests**: Critical user flows

### Running Tests
```bash
npm run test          # Unit tests
npm run test:e2e      # End-to-end tests
npm run test:coverage # Coverage report
```

## 📊 Analytics & Monitoring

- **Vercel Analytics**: Performance and usage metrics
- **Error Tracking**: Built-in error monitoring
- **Custom Events**: User interaction tracking

## 🔒 Security

### Security Features
- **Input Validation**: Zod schemas for all inputs
- **SQL Injection Protection**: Mongoose ODM
- **XSS Protection**: React's built-in protection
- **CSRF Protection**: NextAuth.js built-in
- **Rate Limiting**: API endpoint protection
- **Environment Variables**: Secure configuration

## 🌍 Internationalization

### Supported Languages
- **English** (en) - Default
- **Sinhala** (si) - Sri Lankan
- **Tamil** (ta) - Sri Lankan

### Localization Features
- **Currency Formatting**: LKR with proper formatting
- **Date/Time**: Localized date and time display
- **Number Formatting**: Localized number formats

## 📈 Performance

### Optimization Features
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Caching**: Edge caching for static content
- **CDN**: Global content delivery
- **Bundle Analysis**: Built-in bundle analyzer

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Demo Credentials
After running `npm run seed`, you can use these demo accounts:

- **Admin**: admin@raksha.lk
- **Customer**: john@example.com
- **Provider**: premier@example.com

### Getting Help
- **Documentation**: Check this README
- **Issues**: Create a GitHub issue
- **Discussions**: Use GitHub Discussions

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Core platform setup
- ✅ Basic booking flow
- ✅ Payment integration
- ✅ User authentication

### Phase 2 (Next)
- 🔄 Advanced search and filters
- 🔄 Real-time messaging
- 🔄 Mobile app
- 🔄 Advanced analytics

### Phase 3 (Future)
- 📋 AI-powered recommendations
- 📋 Multi-language support
- 📋 Advanced reporting
- 📋 API for third-party integrations

---

**Built with ❤️ for Sri Lanka's travel industry**