import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sreealagarenterprises.shecare',
  appName: 'SHE CARE',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#ffffff",
      androidScaleType: "CENTER_CROP",
      showSpinner: true,
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#10b981",
    },
    StatusBar: {
      style: "LIGHT",
      backgroundColor: "#10b981",
      overlaysWebView: true,
    }
  }
};

export default config;
