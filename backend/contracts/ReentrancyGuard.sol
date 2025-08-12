// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title ReentrancyGuard
/// @notice Protects functions from reentrant calls
/// @dev Use the `nonReentrant` modifier on functions you want to protect
contract ReentrancyGuard {
    // Lock status: 1 = unlocked, 2 = locked
    uint256 private constant _NOT_ENTERED = 1;
    uint256 private constant _ENTERED = 2;

    uint256 private _status;

    constructor() {
        _status = _NOT_ENTERED;
    }

    /// @dev Prevents a contract from calling itself, directly or indirectly.
    modifier nonReentrant() {
        // On the first call to nonReentrant, _status will be _NOT_ENTERED
        require(_status != _ENTERED, "ReentrancyGuard: reentrant call");

        // Any calls after this will fail until _status is reset
        _status = _ENTERED;

        _;

        // Reset the status back to not entered
        _status = _NOT_ENTERED;
    }
}
