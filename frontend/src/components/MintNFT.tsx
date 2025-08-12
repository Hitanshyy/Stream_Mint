// src/components/MintNFT.tsx
import React, { useState } from "react";
import { getContractWithSignerFromWindow } from "../lib/contract";
import { parseEther } from "ethers";

export default function MintNFT() {
  const [metadataUri, setMetadataUri] = useState("");
  const [priceEth, setPriceEth] = useState("0"); // optional price (in ETH or CORE)
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onMint(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setTxHash(null);

    if (!metadataUri) {
      setError("Please provide metadata URI (e.g. ipfs://CID or http URL).");
      return;
    }

    try {
      setLoading(true);
      const contract = await getContractWithSignerFromWindow();

    
      const priceWei = priceEth && Number(priceEth) > 0 ? parseEther(priceEth) : 0n;

      // Call the mint function (adjust args if your contract differs)
      const tx = await contract.mint(metadataUri, priceWei);
      // wait for confirmation
      const receipt = await tx.wait();
      setTxHash(receipt.transactionHash ?? tx.hash ?? null);
      setMetadataUri("");
      setPriceEth("0");
    } catch (err: any) {
      console.error("Mint error:", err);
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 rounded bg-gray-800 text-white max-w-xl">
      <h2 className="text-xl font-semibold mb-3">Mint NFT</h2>

      <form onSubmit={onMint} className="space-y-3">
        <label className="block">
          <div className="text-sm text-gray-300">Metadata URI</div>
          <input
            value={metadataUri}
            onChange={(e) => setMetadataUri(e.target.value)}
            placeholder="e.g. ipfs://bafy..."
            className="w-full mt-1 p-2 rounded bg-gray-900 border border-gray-700"
          />
        </label>

        <label className="block">
          <div className="text-sm text-gray-300">Price (CORE) — optional</div>
          <input
            value={priceEth}
            onChange={(e) => setPriceEth(e.target.value)}
            placeholder="0 (leave 0 for free mint)"
            className="w-40 mt-1 p-2 rounded bg-gray-900 border border-gray-700"
          />
        </label>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50"
          >
            {loading ? "Minting..." : "Mint NFT"}
          </button>
        </div>

        {txHash && (
          <div className="text-sm text-green-300">
            Minted — tx:{" "}
            <a
              className="underline"
              href={`https://explorer.coredao.org/tx/${txHash}`} // adjust explorer URL for Core testnet if needed
              target="_blank"
              rel="noreferrer"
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
