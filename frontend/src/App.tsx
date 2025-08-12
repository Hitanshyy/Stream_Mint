// src/App.tsx
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import Header from "./components/layout/Header";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AllNFTs from "./pages/AllNFTs";
import MintNFT from "./pages/MintNFT";
import BuyAccessNFT from "./components/BuyAccessNFT"; // New import

const queryClient = new QueryClient();

const App: React.FC = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* If you want to update Header with BuyAccess link, here's a minimal example */}
          <header className="p-4 bg-gray-900 text-white flex space-x-4">
            <Link to="/">Home</Link>
            <Link to="/nfts">All NFTs</Link>
            <Link to="/mint">Mint NFT</Link>
            <Link to="/buy-access">Buy Access</Link> {/* New nav link */}
          </header>

          {/* Or keep your existing <Header /> component if it already has navigation */}

       <Routes>
  <Route path="/" element={<Index />} />
  <Route path="/nfts" element={<AllNFTs />} />
  <Route path="/mint" element={<MintNFT />} />
  <Route path="/buy-access" element={<BuyAccessNFT />} />  {/* NEW ROUTE */}
  <Route path="*" element={<NotFound />} />
</Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
