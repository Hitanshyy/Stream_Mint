import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ethers } from "ethers";
import PayToViewNFTAbi from "../abis/PayToViewNFT.json"; // Adjust path if needed

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
