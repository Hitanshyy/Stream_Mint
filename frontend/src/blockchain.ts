import { ethers } from "ethers";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "0xYourContractAddress";

// Minimal ABI needed for your contract functions
const CONTRACT_ABI = [
  "function mint(string metadataURI, uint256 price) external returns (uint256)",
  "function buyAccess(uint256 tokenId) external payable",
  "function hasAccess(uint256 tokenId, address user) view returns (bool)",
  "event AccessPurchased(uint256 indexed tokenId, address indexed buyer, uint256 priceWei)"
];

let provider: ethers.BrowserProvider;
let signer: ethers.JsonRpcSigner;
let contract: ethers.Contract;

export async function connectWallet(): Promise<string> {
  if (!window.ethereum) throw new Error("MetaMask not installed");

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();
  contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

  return signer.getAddress();
}

function getContract(): ethers.Contract {
  if (!contract) throw new Error("Wallet not connected");
  return contract;
}

export async function mintNFT(metadataURI: string, priceEther: string): Promise<number> {
  const contract = getContract();
  const priceWei = ethers.parseEther(priceEther);
  const tx = await contract.mint(metadataURI, priceWei);
  const receipt = await tx.wait();
  // Get tokenId from first event argument
  const tokenId = receipt.events?.[0].args?.[0];
  if (!tokenId) throw new Error("Token ID not found in transaction receipt");
  return Number(tokenId);
}

export async function buyAccess(tokenId: number, priceEther: string): Promise<void> {
  const contract = getContract();
  const priceWei = ethers.parseEther(priceEther);
  const tx = await contract.buyAccess(tokenId, { value: priceWei });
  await tx.wait();
}

export async function checkAccess(tokenId: number, userAddress: string): Promise<boolean> {
  const contract = getContract();
  return await contract.hasAccess(tokenId, userAddress);
}
