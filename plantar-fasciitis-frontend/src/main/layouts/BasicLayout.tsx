import React from 'react';
import Header from '../components/header/Header.tsx';
import Footer from '../components/footer/Footer.tsx';

export default function BasicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1">{children}</main>
      <Footer />
    </div>
  );
}
