import guyImage from "./guy-fieri.png";

export function renderAboutSection() {
    const content = document.getElementById('content');

    const aboutContainer = document.createElement('section');
    aboutContainer.className = 'about-container';

    const textColumn = document.createElement('div');
    textColumn.className = 'about-text';

    const aboutTitle = document.createElement('h2');
    aboutTitle.className = 'about-title';
    aboutTitle.textContent = 'The Mayor of Flavortown';

    const aboutParagraph1 = document.createElement('p');
    aboutParagraph1.textContent = "Welcome to the capital of culinary cool. Guy Fieri's Flavortown isn't just a restaurant; it's a high-octane journey through the boldest flavors in the country.";

    const aboutParagraph2 = document.createElement('p');
    aboutParagraph2.textContent = "From award-winning burgers to signature smoked meats, every dish is crafted with a rock 'n' roll attitude and a commitment to big, righteous taste.";

    textColumn.appendChild(aboutTitle);
    textColumn.appendChild(aboutParagraph1);
    textColumn.appendChild(aboutParagraph2);

    // Right Column: Image/Visual Element
    const imageColumn = document.createElement('div');
    imageColumn.className = 'about-image-wrapper';

    const aboutImg = document.createElement('img');
    aboutImg.src = guyImage; 
    aboutImg.alt = 'Guy Fieri in the kitchen';
    aboutImg.className = 'about-hero-img';

    imageColumn.appendChild(aboutImg);

    
    aboutContainer.appendChild(textColumn);
    aboutContainer.appendChild(imageColumn);
    
    content.appendChild(aboutContainer);
}

// Execute function
//renderAboutSection();