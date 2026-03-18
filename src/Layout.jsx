import React from 'react';
import { LanguageProvider } from './components/context/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#FEFAE0]">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}