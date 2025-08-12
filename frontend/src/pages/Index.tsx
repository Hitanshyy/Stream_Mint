import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>StreamMint — View & Mint</title>
        <meta
          name="description"
          content="View and create Video NFTs. Explore all non-fungible video tokens and mint your own with a modern, dark-themed interface."
        />
        <link rel="canonical" href="/" />
        <meta property="og:title" content="Video NFTs — View & Mint" />
        <meta
          property="og:description"
          content="Explore and create Video NFTs in a modern, dark-themed app."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "VideoNFTs",
              url: "/",
            }),
          }}
        />
      </Helmet>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 hero-aurora" aria-hidden="true" />
          <div className="container mx-auto px-4 py-24 md:py-32 relative">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                View and Create Video NFTs (Non Fungible Tokens)
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Video NFTs are unique, verifiable digital assets that represent
                video content on the blockchain. Discover trending collections
                and mint your own creations.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Button asChild variant="hero" size="lg">
                  <Link to="/nfts">Explore All</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
