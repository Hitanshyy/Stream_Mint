// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "./ReentrancyGuard.sol";

contract PayToViewNFT is ERC721, ReentrancyGuard {
    uint256 public nextId;
    mapping(uint256 => string) private _tokenURIs;
    mapping(uint256 => uint256) public price; // price in wei per tokenId
    mapping(uint256 => mapping(address => bool)) public hasAccess;

    event Minted(uint256 indexed tokenId, address indexed creator, string metadataURI, uint256 paidAmount);
    event PriceSet(uint256 indexed tokenId, uint256 priceWei);
    event AccessPurchased(uint256 indexed tokenId, address indexed buyer, uint256 priceWei);

    constructor() ERC721("StreamMintNFT", "SMN") {}

    // Mint NFT & pay at the same time
    function mint(string calldata metadataURI, uint256 _price) external payable nonReentrant returns (uint256)

 {
        require(msg.value > 0, "Minting requires payment");
        require(msg.value >= _price, "Payment must be >= price");

        uint256 tokenId = nextId++;
        _safeMint(msg.sender, tokenId);
        _tokenURIs[tokenId] = metadataURI;
        price[tokenId] = _price;

        // Send funds to contract owner (or you can send somewhere else)
        (bool sent, ) = payable(owner()).call{value: msg.value}("");
        require(sent, "Payment transfer failed");

        emit Minted(tokenId, msg.sender, metadataURI, msg.value);
        if (_price > 0) {
            emit PriceSet(tokenId, _price);
        }
        return tokenId;
    }

    // Owner can update price
    function setPrice(uint256 tokenId, uint256 _price) external {
        require(ownerOf(tokenId) == msg.sender, "Only owner can set price");
        price[tokenId] = _price;
        emit PriceSet(tokenId, _price);
    }

    // Pay to buy access to the NFT content
    function buyAccess(uint256 tokenId) external payable nonReentrant {
        uint256 tokenPrice = price[tokenId];
        require(tokenPrice > 0, "NFT not for sale");
        require(msg.value >= tokenPrice, "Insufficient payment");

        hasAccess[tokenId][msg.sender] = true;

        address tokenOwner = ownerOf(tokenId);
        (bool sent, ) = payable(tokenOwner).call{value: msg.value}("");
        require(sent, "Payment transfer failed");

        emit AccessPurchased(tokenId, msg.sender, msg.value);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "Token does not exist");
        return _tokenURIs[tokenId];
    }

    // Get contract owner (so mint payments go to them)
    function owner() public view returns (address) {
        return _owner;
    }

    address private _owner = msg.sender;
}
