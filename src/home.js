import guyImage from "./guy-fieri.png";
import foodPicOne from "./food-pic-1.png";
import foodPicTwo from "./food-pic-2.png";

export function renderFlavortownHome() {
    const content = document.getElementById('content');

    const mainHero = document.createElement('main');
    mainHero.className = 'hero-container';


    const guyDiv = document.createElement('div');
    guyDiv.className = 'guy-container';
    
    const guyImg = document.createElement('img');
    guyImg.src = guyImage;
    guyImg.alt = 'Guy Fieri';
    guyImg.className = 'guy-img';
    
    guyDiv.appendChild(guyImg);

    const contentDiv = document.createElement('div');
    contentDiv.className = 'content-container';

    const title = document.createElement('h1');
    title.className = 'hero-title';
    title.textContent = 'Home to the best grilled meat';

    const gallery = document.createElement('div');
    gallery.className = 'food-gallery';

    const foodItems = [
        { src: foodPicOne, alt: 'Smoked Chicken', label: 'Smoked Chicken' },
        { src: foodPicTwo, alt: 'Grilled Pork', label: 'Grilled Pork' }
    ];

    foodItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'food-card';

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.alt;

        const p = document.createElement('p');
        p.textContent = item.label;

        card.appendChild(img);
        card.appendChild(p);
        gallery.appendChild(card);
    });

    contentDiv.appendChild(title);
    contentDiv.appendChild(gallery);

    mainHero.appendChild(guyDiv);
    mainHero.appendChild(contentDiv);

    content.appendChild(mainHero);
}

// Execute function
//renderFlavortownHome();