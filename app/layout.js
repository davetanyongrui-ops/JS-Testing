import '../styles/globals.css';
import 'aos/dist/aos.css';

export const metadata = {
  title: 'Abex Engineering Pte Ltd | Reliable Pump Solutions',
  description: 'Reliable Pump Solutions for Building, Industrial & Marine Sectors',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}