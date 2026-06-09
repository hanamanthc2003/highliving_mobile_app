import { WebView } from 'react-native-webview';

export default function Home() {
  return (
    <WebView
      source={{ uri: 'https://highliving.in' }}
      style={{ flex: 1 }}
    />
  );
}