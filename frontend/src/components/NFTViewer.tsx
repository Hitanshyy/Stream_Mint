import { useEffect, useState } from "react";
import { BrowserProvider } from "ethers";
import { getContract } from "../lib/contract";

export default function NFTViewer() {
  const [owner, setOwner] = useState<string>("");

  useEffect(() => {
    async function fetchOwner() {
      if (!window.ethereum) return;

      const provider = new BrowserProvider(window.ethereum);
      const contract = getContract(provider);

      const ownerAddress = await contract.ownerOf(1); // Example tokenId = 1
      setOwner(ownerAddress);
    }

    fetchOwner();
  }, []);

  return <div>Owner of Token #1: {owner}</div>;
}
