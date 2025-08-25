import "./globals.css";
export const metadata = {
  title: "Jeopardy Game",
  description: "Bachelorette Jeopardy in Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
