// src/components/DynamicNFTViewer.tsx
import React, { useEffect, useState } from "react";
import { getContractWithProviderFromWindow } from "../lib/contract";

export default function DynamicNFTViewer() {
  const [tokenId, setTokenId] = useState("");
  const [owner, setOwner] = useState("");
  const [error, setError] = useState("");

  async function fetchOwner(id: string) {
    setError("");
    setOwner("");
    if (!id) return;

    try {
      const contract = await getContractWithProviderFromWindow();
      const ownerAddress = await contract.ownerOf(Number(id));
      setOwner(ownerAddress);
    } catch (err: any) {
      setError("Error fetching owner or token does not exist");
      console.error(err);
    }
  }

  useEffect(() => {
    if (tokenId) {
      fetchOwner(tokenId);
    } else {
      setOwner("");
      setError("");
    }
  }, [tokenId]);

  return (
    <div className="p-4 max-w-md mx-auto bg-gray-800 text-white rounded">
      <h2 className="text-xl font-semibold mb-4">Dynamic NFT Viewer</h2>
      <input
        type="number"
        placeholder="Enter Token ID"
        value={tokenId}
        onChange={(e) => setTokenId(e.target.value)}
        className="w-full p-2 rounded mb-4 bg-gray-900 border border-gray-700"
      />
      {owner && <p>Owner of Token #{tokenId}: {owner}</p>}
      {error && <p className="text-red-400">{error}</p>}
    </div>
  );
}
