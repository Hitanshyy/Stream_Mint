// src/components/BuyAccessNFT.tsx
import React, { useState } from "react";
import { getContractWithSignerFromWindow } from "../lib/contract";

export default function BuyAccessNFT() {
  const [tokenId, setTokenId] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onBuyAccess(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setTxHash(null);

    if (!window.ethereum) {
      setError("Ethereum wallet not found. Please install MetaMask.");
      return;
    }

    if (!tokenId) {
      setError("Please enter a token ID");
      return;
    }

    try {
      setLoading(true);

      const contract = await getContractWithSignerFromWindow();

      const tokenIdNum = Number(tokenId);
      if (isNaN(tokenIdNum) || tokenIdNum < 0) {
        setError("Invalid token ID");
        setLoading(false);
        return;
      }

      // Fetch the price for the tokenId from the contract
      const priceWei = await contract.price(tokenIdNum);

      if (priceWei.toString() === "0") {
        setError("This NFT is not for sale / does not require payment");
        setLoading(false);
        return;
      }

      // Call buyAccess function with value = priceWei
      const tx = await contract.buyAccess(tokenIdNum, { value: priceWei });
      const receipt = await tx.wait();

      setTxHash(receipt.transactionHash ?? tx.hash ?? null);
      setTokenId("");
    } catch (err: any) {
      console.error("Buy access error:", err);
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 rounded bg-gray-800 text-white max-w-xl">
      <h2 className="text-xl font-semibold mb-3">Buy Access to NFT</h2>

      <form onSubmit={onBuyAccess} className="space-y-3">
        <input
          type="number"
          min="0"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value)}
          placeholder="Token ID"
          className="w-full p-2 rounded bg-gray-900 border border-gray-700"
        />

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Buy Access"}
        </button>

        {txHash && (
          <div className="text-sm text-green-300">
            Access purchased — tx:{" "}
            <a
              href={`https://explorer.coredao.org/tx/${txHash}`}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              {txHash}
            </a>
          </div>
        )}

        {error && <div className="text-sm text-red-400">Error: {error}</div>}
      </form>
    </div>
  );
}
