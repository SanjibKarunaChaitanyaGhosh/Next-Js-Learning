import Navigation from "../components/Navigation";

export default function RootLayout({children}: {children: React.ReactNode;}) {
  return (
    <html>
      <body>
        <p>This is Navigation Bar</p>
        {<Navigation />}
        {children}
      </body>
    </html>
  );
}
