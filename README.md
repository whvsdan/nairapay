# NairaPay - Modern Fintech Application

NairaPay is a modern, classy fintech application built with Next.js, Supabase, and TypeScript. It provides users with seamless money transfers using user tags, crypto wallet management, and a comprehensive financial dashboard.

## 🚀 Features

### Core Features
- **User Authentication**: Secure email/password authentication powered by Supabase
- **User Tags**: Send money using unique user tags (e.g., @johndoe) instead of account numbers
- **Crypto Wallet**: Built-in cryptocurrency wallet for managing digital assets
- **Money Transfers**: Instant transfers between users within the app
- **Real-time Dashboard**: Modern dashboard with transaction history and balance overview
- **Responsive Design**: Mobile-first design that works perfectly on all devices

### Security Features
- **Row Level Security (RLS)**: Database-level security ensuring users can only access their own data
- **Encrypted Private Keys**: Crypto wallet private keys are encrypted and stored securely
- **Session Management**: Secure session handling with automatic token refresh
- **Input Validation**: Comprehensive form validation and error handling

### Design System
- **Color Scheme**: Modern black, grey, green, and white color palette
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Reusable UI components built with shadcn/ui
- **Dark Mode**: Full dark mode support with seamless switching

## 🛠 Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL database, Authentication, Real-time subscriptions)
- **UI Components**: shadcn/ui component library
- **Styling**: Tailwind CSS with custom design tokens
- **Deployment**: Vercel (recommended)

## 📊 Database Schema

### Tables
1. **profiles**: User profile information and unique user tags
2. **wallets**: User wallet balances for different currencies
3. **crypto_wallets**: Cryptocurrency wallet management
4. **transactions**: Transaction history and money transfer records

### Security
- All tables use Row Level Security (RLS)
- Users can only access their own data
- Secure policies for CRUD operations
- Encrypted sensitive data storage

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account and project
- Git for version control

### Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see Environment Variables section)
4. Run database migrations (scripts are provided in `/scripts` folder)
5. Start development server: `npm run dev`

### Environment Variables
The following environment variables are automatically configured when using Supabase integration:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- Database connection strings (POSTGRES_URL, etc.)

## 📱 User Journey

### New User Registration
1. User visits landing page and clicks "Get Started"
2. Fills out registration form with email, password, and full name
3. Receives email verification link
4. Clicks verification link to activate account
5. Automatically redirected to dashboard with default wallet created

### Money Transfer Process
1. User navigates to transfer section in dashboard
2. Enters recipient's user tag (e.g., @johndoe)
3. Specifies amount and optional description
4. Confirms transfer details
5. Transaction is processed instantly
6. Both users receive real-time notifications

### Crypto Wallet Management
1. User accesses crypto wallet section
2. Views supported cryptocurrencies and balances
3. Can generate new wallet addresses
4. Send/receive crypto with secure key management
5. View transaction history and portfolio performance

## 🔒 Security Considerations

### Data Protection
- All sensitive data is encrypted at rest
- Private keys are encrypted before storage
- User sessions are managed securely
- Input sanitization and validation on all forms

### Access Control
- Row Level Security ensures data isolation
- API endpoints validate user permissions
- Middleware protects authenticated routes
- Session tokens are refreshed automatically

## 🎨 Design Philosophy

### Modern & Classy
- Clean, minimalist interface design
- Sophisticated color palette (black, grey, green, white)
- Smooth animations and transitions
- Professional typography and spacing

### User Experience
- Intuitive navigation and user flows
- Clear visual hierarchy and information architecture
- Responsive design for all screen sizes
- Accessible components following WCAG guidelines

## 📈 Future Enhancements

### Planned Features
- Multi-currency support
- International transfers
- Investment portfolio tracking
- Bill payment integration
- Merchant payment solutions
- Mobile app development

### Technical Improvements
- Advanced analytics dashboard
- Real-time notifications system
- Enhanced security features
- Performance optimizations
- API rate limiting

## 🤝 Contributing

We welcome contributions to NairaPay! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes with proper testing
4. Submit a pull request with detailed description
5. Ensure all tests pass and code follows our style guide

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the documentation
- Open an issue on GitHub
- Contact our support team

---

Built with ❤️ by the NairaPay team. Empowering the future of digital finance.
