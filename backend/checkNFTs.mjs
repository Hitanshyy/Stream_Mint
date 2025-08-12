import { readFile } from "fs/promises";
import { resolve } from "path";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xf52E68A1D6DA7F22c23b30A0749153e7Ad1DAE69";

async function loadABI() {
  const path = resolve("../frontend/src/abis/PayToViewNFT.json");
  const data = await readFile(path, "utf8");
  return JSON.parse(data);
}

async function main() {
  try {
    const PayToViewNFTAbi = await loadABI();

    const provider = new ethers.JsonRpcProvider("https://rpc.test2.btcs.network");
    const contract = new ethers.Contract(CONTRACT_ADDRESS, PayToViewNFTAbi, provider);

    // Get all Transfer events (minting has from = zero address)
    const zeroAddress = "0x0000000000000000000000000000000000000000";
    const filter = contract.filters.Transfer(zeroAddress);
    const events = await contract.queryFilter(filter);

    console.log(`All Transfer Events (mints): ${events.length}`);

    const tokenIds = events.map(event => event.args.tokenId);

    console.log("Minted Token IDs:", tokenIds);

    // Optionally fetch metadata for each token
    for (const tokenId of tokenIds) {
      try {
        let tokenURI = await contract.tokenURI(tokenId);
        if (tokenURI.startsWith("ipfs://")) {
          tokenURI = "https://ipfs.io/ipfs/" + tokenURI.slice(7);
        }
        console.log(`Token ID ${tokenId.toString()} URI: ${tokenURI}`);

        const metadataRes = await fetch(tokenURI);
        if (!metadataRes.ok) {
          console.warn(`Failed to fetch metadata for token ${tokenId.toString()}`);
          continue;
        }
        const metadata = await metadataRes.json();
        console.log(`Metadata for Token ID ${tokenId.toString()}:`, metadata);
      } catch (err) {
        console.warn(`Error loading metadata for token ${tokenId.toString()}:`, err);
      }
    }
  } catch (error) {
    console.error("Error in main:", error);
  }
}

main();
