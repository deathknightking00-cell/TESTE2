
import './globals.css'
export const metadata = { title: 'Universidade Pai Ausente', description: 'Cresceste sem guia. Agora torna-te imparável.' }
export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  )
}
