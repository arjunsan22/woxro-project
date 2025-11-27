import './globals.css';

export const metadata = {
  title: 'woxro-project',
  description: 'Build using nextjs and threejs',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}