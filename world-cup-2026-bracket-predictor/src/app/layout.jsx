import "./globals.css";

export const metadata = {
  title: "World Cup 2026 Bracket Predictor",
  description: "Predict the full 2026 World Cup bracket.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
