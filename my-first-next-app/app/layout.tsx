export default function RootLayout({ children }: { children: React.ReactNode }){
  return(
    <html>
      <body>
          <p>This is Navigation Bar</p>
          {children}
      </body>
    </html>
  )
}