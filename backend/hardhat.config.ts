import { HardhatUserConfig } from "hardhat/config";
import * as dotenv from "dotenv";
import "@nomicfoundation/hardhat-toolbox";


dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.20", 
  networks: {
    coreTestnet: {
      url: process.env.CORE_TESTNET_RPC_URL || "",
      accounts:
        process.env.CORE_TESTNET_PRIVATE_KEY !== undefined
          ? [process.env.CORE_TESTNET_PRIVATE_KEY]
          : [],
    },
  },
};

export default config;
