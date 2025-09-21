import './globals.css';
import ClientWrapper from '@/components/ClientWrapper';
import Footer from '@/components/Footer';
import { Lato, Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  weight: ['700', '800'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const lato = Lato({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata = {
  title: 'My Portfolio',
  description: 'Personal portfolio and blog',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lato.variable} ${montserrat.variable}`}>
      <body>
        <ClientWrapper>
          {children}
        </ClientWrapper>
        <Footer />
      </body>
    </html>
  );
}