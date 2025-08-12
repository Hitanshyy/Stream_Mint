import { BrowserProvider, Contract, JsonRpcProvider } from "ethers";
import PayToViewNFTAbi from "../abis/PayToViewNFT.json";

const CONTRACT_ADDRESS = import.meta.env.VITE_CORE_TESTNET_NFT_CONTRACT_ADDRESS!;
const RPC_URL = import.meta.env.VITE_CORE_TESTNET_RPC_URL!;

// Provider for read-only operations (using your RPC)
export const rpcProvider = new JsonRpcProvider(RPC_URL);

// Function to get signer-connected contract (wallet must be connected)
export async function getContractWithSignerFromWindow() {
  if (!window.ethereum) throw new Error("No wallet found");

  // Request wallet connection
  await window.ethereum.request({ method: "eth_requestAccounts" });

  // Use BrowserProvider (ethers v6) from wallet
  const provider = new BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new Contract(CONTRACT_ADDRESS, PayToViewNFTAbi, signer);
}
