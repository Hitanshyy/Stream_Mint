import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ethers } from "ethers";
import PayToViewNFTAbi from "../abis/PayToViewNFT.json";

const CONTRACT_ADDRESS = "0xf52E68A1D6DA7F22c23b30A0749153e7Ad1DAE69";

interface NFTItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

function convertIPFSUri(uri: string): string {
  if (!uri) return "";
  if (uri.startsWith("ipfs://")) {
    return "https://ipfs.io/ipfs/" + uri.slice(7);
  }
  return uri;
}

const AllNFTs = () => {
  const [nfts, setNfts] = useState<NFTItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNFTs() {
      try {
        const provider = new ethers.JsonRpcProvider("https://rpc.test2.btcs.network");
        const contract = new ethers.Contract(CONTRACT_ADDRESS, PayToViewNFTAbi, provider);

        // Since contract does NOT support ERC721Enumerable, use Transfer event scanning:
        const zeroAddress = "0x0000000000000000000000000000000000000000";
        const filter = contract.filters.Transfer(zeroAddress);
        const events = await contract.queryFilter(filter);

        // Cast event to any to access args without type error
        const tokenIds: bigint[] = events.map(event => (event as any).args.tokenId);

        const items: NFTItem[] = [];

        for (const tokenId of tokenIds) {
          try {
            let tokenURI: string = await contract.tokenURI(tokenId);
            tokenURI = convertIPFSUri(tokenURI);

            const metadataRes = await fetch(tokenURI);
            if (!metadataRes.ok) {
              console.warn(`Failed to fetch metadata for token ${tokenId.toString()}`);
              continue;
            }

            const metadata = await metadataRes.json();

            items.push({
              id: Number(tokenId),
              title: metadata.name || `Video NFT #${tokenId.toString()}`,
              description: metadata.description || "",
              image: convertIPFSUri(metadata.image),
            });
          } catch (err) {
            console.warn(`Error loading metadata for token ${tokenId.toString()}:`, err);
          }
        }

        setNfts(items);
      } catch (error) {
        console.error("Error fetching NFTs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchNFTs();
  }, []);

  return (
    <>
      <Helmet>
        <title>All Video NFTs | Explore Collections</title>
        <meta
          name="description"
          content="Browse all Video NFTs. Explore collections and discover trending non-fungible video tokens."
        />
        <link rel="canonical" href="/nfts" />
      </Helmet>

      <main className="container mx-auto px-4 py-10">
        <section className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-semibold">All Video NFTs</h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover curated video NFT collections. This is a demo view; connect your backend to load live NFTs.
          </p>

          {loading ? (
            <p>Loading NFTs...</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {nfts.length === 0 ? (
                <p>No NFTs minted yet.</p>
              ) : (
                nfts.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-lg border border-border bg-card/60 p-4 transition-transform duration-300 hover:scale-[1.01]"
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="aspect-video rounded-md object-cover" />
                    ) : (
                      <div className="aspect-video rounded-md bg-muted/40" aria-label="Video NFT placeholder" />
                    )}
                    <div className="mt-4 space-y-2">
                      <h2 className="text-lg font-medium">{item.title}</h2>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          <div className="pt-6">
            <Button asChild variant="outline">
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
};

export default AllNFTs;
