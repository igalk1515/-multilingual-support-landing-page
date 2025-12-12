export const metadata = {
  title: 'Landing Skeleton',
  description: 'Next.js Multilingual Starter',
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
