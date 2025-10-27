import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Quantum Hydrogen Analyzer',
  description:
    'Visualize a pyqpanda3-based VQE solution for estimating the ground state energy of molecular hydrogen.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
