export function renderFoodMenu() {
    const content = document.getElementById('content');

    const menuContainer = document.createElement('div');
    menuContainer.className = 'menu-container';

    const menuTitle = document.createElement('h2');
    menuTitle.className = 'menu-title';
    menuTitle.textContent = 'Flavortown Menu';

    const menuList = document.createElement('div');
    menuList.className = 'menu-list';

    const menuData = [
        { item: 'Trash Can Nachos', price: '$18', desc: 'Stacked high with smoked pork, pit beans, and cheese sauce.' },
        { item: 'Dragon’s Breath Chili', price: '$12', desc: 'Slow-simmered beef with poblano peppers and crispy tortillas.' },
        { item: 'Bourbon Brown Sugar Wings', price: '$15', desc: 'Jumbo wings tossed in a sweet and spicy glaze.' },
        { item: 'The Mayor’s Burger', price: '$19', desc: 'Double patty, donkey sauce, and crispy onion straws.' }
    ];

    menuData.forEach(data => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';

        const itemHeader = document.createElement('div');
        itemHeader.className = 'item-header';

        const itemName = document.createElement('span');
        itemName.className = 'item-name';
        itemName.textContent = data.item;

        const itemPrice = document.createElement('span');
        itemPrice.className = 'item-price';
        itemPrice.textContent = data.price;

        const itemDesc = document.createElement('p');
        itemDesc.className = 'item-desc';
        itemDesc.textContent = data.desc;

        itemHeader.appendChild(itemName);
        itemHeader.appendChild(itemPrice);
        menuItem.appendChild(itemHeader);
        menuItem.appendChild(itemDesc);
        
        menuList.appendChild(menuItem);
    });

    menuContainer.appendChild(menuTitle);
    menuContainer.appendChild(menuList);
    content.appendChild(menuContainer);
}

// Execute function
//renderFoodMenu();