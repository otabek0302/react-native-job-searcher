# React Native Job Searcher 🚀

A modern, cross-platform job search application built with React Native, Expo, and NativeWind. Search for remote jobs, browse by categories, and view detailed job information with a beautiful, responsive UI.

## ✨ Features

- **🔍 Smart Job Search**: Search jobs by title, company, or location
- **📱 Cross-Platform**: Works on iOS, Android, and Web
- **🌙 Dark/Light Theme**: Toggle between themes with smooth transitions
- **🏢 Company Information**: View company logos and details
- **📋 Job Categories**: Browse jobs by different categories
- **💼 Job Details**: Comprehensive job information with skills and requirements
- **🎨 Modern UI**: Beautiful, responsive design with Tailwind CSS
- **⚡ Real-time Data**: Fetch live job data from Remotive API
- **📱 Responsive Design**: Optimized for all screen sizes

## 🛠️ Tech Stack

- **Frontend**: React Native 0.79.5
- **Framework**: Expo SDK 53
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context API
- **HTTP Client**: Axios
- **TypeScript**: Full type safety
- **Build Tool**: Metro bundler with NativeWind support

## 📱 Screenshots

The app includes the following main screens:
- **Home**: Popular jobs, nearby jobs, and job categories
- **Search Results**: Filtered job listings with detailed cards
- **Job Details**: Comprehensive job information and application
- **Category View**: Jobs filtered by specific categories

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd react-native-job-searcher
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on your preferred platform**
   - **iOS**: Press `i` in the terminal or scan QR code with Expo Go
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go
   - **Web**: Press `w` in the terminal

## 📁 Project Structure

```
react-native-job-searcher/
├── app/                    # Expo Router app directory
│   ├── _layout.tsx        # Root layout component
│   ├── index.tsx          # Home screen
│   ├── category/          # Category routes
│   └── job-details/       # Job detail routes
├── components/             # Reusable components
│   ├── ui/                # UI components (buttons, cards, etc.)
│   ├── sections/          # Screen sections
│   └── layout/            # Layout components (header, footer)
├── contexts/               # React Context providers
│   ├── search-context.tsx # Search state management
│   └── theme-context.tsx  # Theme state management
├── lib/                    # Utility functions and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   ├── constants.ts       # App constants
│   └── color-theme.ts     # Theme color definitions
├── hook/                   # Custom React hooks
│   └── useFetch.ts        # Data fetching hook
├── providers/              # App providers
│   └── provider-app.tsx   # Main app provider
├── assets/                 # Static assets
│   ├── images/            # Images and logos
│   └── fonts/             # Custom fonts
└── global.css              # Global Tailwind CSS
```

## 🎨 Customization

### Colors and Themes

The app uses a comprehensive color system defined in `lib/color-theme.ts`:

- **Primary**: Blue (#1B5FFE) - Main brand color
- **Secondary**: Gray (#6B7280) - Secondary text and elements
- **Accent**: Green (#10B981) - Success and accent elements
- **Background**: White/Dark - Main background colors
- **Surface**: Light gray/Dark gray - Card and component backgrounds

### Styling

The app uses NativeWind (Tailwind CSS for React Native) for consistent styling:
- Responsive design classes
- Dark/light theme support
- Custom color variables
- Consistent spacing and typography

## 🔧 Development

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint for code quality

### Code Quality

- **ESLint**: Code linting with Expo configuration
- **Prettier**: Code formatting with Tailwind CSS plugin
- **TypeScript**: Full type safety and IntelliSense
- **Pre-commit hooks**: Automated code quality checks

## 📊 API Integration

The app integrates with the **Remotive API** to fetch:
- Remote job listings
- Job categories
- Company information
- Job details and requirements

### API Endpoints Used

- `GET /api/remote-jobs` - Fetch job listings
- `GET /api/remote-jobs/categories` - Fetch job categories
- Search and filtering parameters supported

## 🌟 Key Components

### SearchResultsCart
A comprehensive job card component that displays:
- Company logo and name
- Job title and posting date
- Job type, category, location, and salary
- Skills and tags
- Action buttons

### Theme System
- Automatic theme detection
- Smooth theme transitions
- Consistent color scheme across components
- Dark mode support for better user experience

## 🚀 Deployment

### Building for Production

1. **Configure app.json** with your app details
2. **Build the app**:
   ```bash
   expo build:android  # For Android
   expo build:ios      # For iOS
   expo build:web      # For web
   ```

3. **Submit to stores**:
   - Google Play Store (Android)
   - App Store (iOS)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Expo** for the amazing development platform
- **NativeWind** for bringing Tailwind CSS to React Native
- **Remotive** for providing the job search API
- **React Native community** for continuous support and improvements

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the Expo documentation
- Join the React Native community

---

**Happy coding! 🎉**
