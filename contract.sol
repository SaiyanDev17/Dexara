// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title Dexara - A decentralized marketplace for digital assets
/// @author Your Name
/// @notice List, buy, and transfer digital items on-chain
contract Dexara {

    // ─────────────────────────────────────────────
    //  Structs & Storage
    // ─────────────────────────────────────────────

    struct Item {
        uint id;
        string name;
        string description;
        uint price;
        address seller;
        address owner;
        bool isSold;
    }

    uint public itemCount = 0;
    mapping(uint => Item) public items;
    mapping(address => uint[]) public ownedItems;

    // ─────────────────────────────────────────────
    //  Events
    // ─────────────────────────────────────────────

    event ItemListed(uint indexed id, string name, string description, uint price, address indexed seller);
    event ItemPurchased(uint indexed id, string name, address indexed buyer, uint price);
    event ItemTransferred(uint indexed id, address indexed from, address indexed to);

    // ─────────────────────────────────────────────
    //  Functions
    // ─────────────────────────────────────────────

    /// @notice List a new item on the marketplace
    function listItem(string memory _name, string memory _description, uint _price) public {
        require(_price > 0, "Price must be greater than zero");
        require(bytes(_name).length > 0, "Name cannot be empty");

        itemCount++;
        items[itemCount] = Item(
            itemCount,
            _name,
            _description,
            _price,
            msg.sender,
            msg.sender,
            false
        );
        ownedItems[msg.sender].push(itemCount);

        emit ItemListed(itemCount, _name, _description, _price, msg.sender);
    }

    /// @notice Purchase a listed item by sending the exact price in ETH
    function purchaseItem(uint _id) public payable {
        Item storage item = items[_id];
        require(_id > 0 && _id <= itemCount, "Item does not exist");
        require(msg.value == item.price, "Incorrect price sent");
        require(!item.isSold, "Item is already sold");
        require(msg.sender != item.seller, "Seller cannot buy their own item");

        item.isSold = true;

        // Use call instead of transfer — avoids 2300 gas limit issues
        (bool success, ) = payable(item.seller).call{value: msg.value}("");
        require(success, "Payment to seller failed");

        _transferOwnership(_id, item.seller, msg.sender);

        emit ItemPurchased(_id, item.name, msg.sender, item.price);
    }

    /// @notice Transfer ownership of an owned item to another address
    function transferItem(uint _id, address _to) public {
        Item storage item = items[_id];
        require(_id > 0 && _id <= itemCount, "Item does not exist");
        require(msg.sender == item.owner, "You do not own this item");
        require(_to != address(0), "Invalid recipient address");
        require(_to != msg.sender, "Cannot transfer to yourself");

        _transferOwnership(_id, msg.sender, _to);

        emit ItemTransferred(_id, msg.sender, _to);
    }

    /// @notice Get all item IDs owned by a given address
    function getItemsByOwner(address _owner) public view returns (uint[] memory) {
        return ownedItems[_owner];
    }

    // ─────────────────────────────────────────────
    //  Internal Helpers
    // ─────────────────────────────────────────────

    function _transferOwnership(uint _id, address _from, address _to) internal {
        Item storage item = items[_id];
        item.owner = _to;

        // Remove item from previous owner's list
        uint[] storage fromItems = ownedItems[_from];
        for (uint i = 0; i < fromItems.length; i++) {
            if (fromItems[i] == _id) {
                fromItems[i] = fromItems[fromItems.length - 1];
                fromItems.pop();
                break;
            }
        }

        // Add item to new owner's list
        ownedItems[_to].push(_id);
    }
}
