import hre from "hardhat";

async function main() {
  const ethers = hre.ethers;
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const NFT = await ethers.getContractFactory("PayToViewNFT");
  const nft = await NFT.deploy();

  // In ethers v6, deploy() itself waits for deployment, no .deployed() needed
  // await nft.deployed(); // <-- Remove this line

  console.log("NFT contract deployed to:", nft.target); // use nft.target, not nft.address
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
