// src/components/TransferNFT.tsx
import React, { useState } from "react";
import { ethers } from "ethers";
import { getContract } from "../lib/contract";

export default function TransferNFT() {
  const [tokenId, setTokenId] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onTransfer(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setTxHash(null);

    if (!tokenId || !toAddress) {
      setError("Provide token ID and recipient address");
      return;
    }

    try {
      setLoading(true);
      if (!window.ethereum) throw new Error("No wallet found");

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = getContract(signer);

      const signerAddress = await signer.getAddress();

      const tx = await contract["safeTransferFrom(address,address,uint256)"](
        signerAddress,
        toAddress,
        Number(tokenId)
      );
      const receipt = await tx.wait();

      setTxHash(receipt.transactionHash ?? tx.hash ?? null);
      setTokenId("");
      setToAddress("");
    } catch (err: any) {
      console.error(err);
      setError(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 rounded bg-gray-800 text-white max-w-xl">
      <h2 className="text-xl font-semibold mb-3">Transfer NFT</h2>
      <form onSubmit={onTransfer} className="space-y-3">
        <input
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value)}
          placeholder="Token ID"
          className="p-2 rounded bg-gray-900 border border-gray-700 w-40"
        />
        <input
          value={toAddress}
          onChange={(e) => setToAddress(e.target.value)}
          placeholder="Recipient address"
          className="p-2 rounded bg-gray-900 border border-gray-700 w-full"
        />
        <button
          disabled={loading}
          className="px-4 py-2 rounded bg-indigo-600"
        >
          {loading ? "Sending..." : "Transfer"}
        </button>

        {txHash && (
          <div className="text-green-300">
            Tx:{" "}
            <a
              href={`https://explorer.coredao.org/tx/${txHash}`}
              target="_blank"
              rel="noreferrer"
            >
              {txHash}
            </a>
          </div>
        )}
        {error && <div className="text-red-400">Error: {error}</div>}
      </form>
    </div>
  );
}
