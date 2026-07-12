"use client";
import React, { useState, useEffect } from 'react';
import { FloatingNavbar } from '../components/FloatingNavbar';
import { Homepage } from '../components/Homepage';
import { Dashboard } from '../components/Dashboard';
import { Editor } from '../components/Editor';
import { CartCheckout } from '../components/CartCheckout';
import { MyDesigns } from '../components/MyDesigns';
import { OrdersTracker } from '../components/OrdersTracker';
import { AdminPanel } from '../components/AdminPanel';
import { AIChatbot } from '../components/AIChatbot';
import { CardDesign } from '../types';
import * as defaultTemplates from '../defaultTemplates';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<string>('home');
  const [activeDesignId, setActiveDesignId] = useState<string | null>(null);
  
  // Custom Saved Designs
  const [designs, setDesigns] = useState<CardDesign[]>([]);
  // Cart container
  const [cart, setCart] = useState<{ design: CardDesign; quantity: number; paperType: string }[]>([]);

  // Fetch designs from JSON local DB on mount
  const fetchDesigns = async () => {
    try {
      const res = await fetch('/api/designs');
      if (res.ok) {
        const data = await res.json();
        setDesigns(data);
      }
    } catch (err) {
      console.error('Failed to load user designs:', err);
    }
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  const handleSaveDesign = async (design: CardDesign) => {
    try {
      const res = await fetch('/api/designs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(design),
      });
      if (res.ok) {
        fetchDesigns(); // reload
      }
    } catch (err) {
      console.error('Failed to sync design onto DB:', err);
    }
  };

  const handleUpdateDesign = async (design: CardDesign) => {
    try {
      const res = await fetch('/api/designs', {
        method: 'POST', // next route handler uses POST to save/update
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(design),
      });
      if (res.ok) {
        fetchDesigns(); // reload
      }
    } catch (err) {
      console.error('Failed to edit design on DB:', err);
    }
  };

  const handleDeleteDesign = async (id: string) => {
    try {
      const res = await fetch(`/api/designs/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchDesigns(); // reload
      }
    } catch (err) {
      console.error('Failed to delete design:', err);
    }
  };

  const handleAddToCart = (design: CardDesign, quantity: number, paperType: string) => {
    setCart([...cart, { design, quantity, paperType }]);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleNavigateToEditor = (designId: string) => {
    setActiveDesignId(designId);
    setCurrentScreen('editor');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] font-sans antialiased text-stone-900 pb-28 relative">
      {/* Background seed paper texture */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

      {/* Navigation Layer */}
      <FloatingNavbar
        currentTab={currentScreen === 'editor' ? 'dashboard' : currentScreen}
        onTabChange={(tab) => {
          setCurrentScreen(tab);
          setActiveDesignId(null);
        }}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
      />

      {/* Screen Routing Container */}
      <main className="w-full pt-20 animate-fade-in">
        {currentScreen === 'home' && (
          <Homepage 
            onStartDesigning={() => setCurrentScreen('dashboard')} 
          />
        )}

        {currentScreen === 'dashboard' && (
          <Dashboard
            onSaveDesign={handleSaveDesign}
            onNavigateToEditor={handleNavigateToEditor}
            templates={defaultTemplates}
          />
        )}

        {currentScreen === 'editor' && activeDesignId && (
          <Editor
            designId={activeDesignId}
            designs={designs}
            onUpdateDesign={handleUpdateDesign}
            onNavigate={(screen) => {
              setCurrentScreen(screen);
              setActiveDesignId(null);
            }}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentScreen === 'mydesigns' && (
          <MyDesigns
            designs={designs}
            onNavigateToEditor={handleNavigateToEditor}
            onNavigate={setCurrentScreen}
            onDeleteDesign={handleDeleteDesign}
            onSaveDesign={handleSaveDesign}
          />
        )}

        {currentScreen === 'cart' && (
          <CartCheckout
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onPlaceOrder={() => {}}
            onNavigate={setCurrentScreen}
          />
        )}

        {currentScreen === 'orders' && (
          <OrdersTracker 
            onNavigate={setCurrentScreen} 
          />
        )}

        {currentScreen === 'admin' && (
          <AdminPanel />
        )}
      </main>

      {/* AI Chatbot Support */}
      <AIChatbot />
    </div>
  );
}
