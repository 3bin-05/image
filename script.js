/*
    -------------------------------------------
    File: script.js
    Description: JavaScript logic for the Image Gallery.
    This script handles the dynamic creation of thumbnails and
    the interactive behavior of the gallery.
    -------------------------------------------
*/

// Task: Image Gallery
// This script demonstrates the use of arrays, objects, loops, functions,
// conditionals, and event listeners.

// 1. Data Structure: An array of objects to store image information.
// Each object contains the source URL and the alt text for the image.
const images = [
    { src: '1.jpg', alt: 'Sree Pathmanabha swamy temple.' },
    { src: '2.jpg', alt: 'ChadGPT.' },
    { src: '3.jpg', alt: 'Useless project tinkerhub.' },
    { src: '4.jpg', alt: 'Astral 2k25.' },
    { src: '5.jpg', alt: 'Fam.' }
];

// 2. DOM Elements: Get references to the HTML elements we need to manipulate.
const mainImage = document.querySelector('.main-image');
const imageDescription = document.querySelector('.image-description');
const thumbnailList = document.querySelector('.thumbnail-list');

// 3. Functions: Define the core logic of the gallery.

// Function to update the main image and its description.
function updateMainImage(imageObject) {
    // Conditional check: If the image object is valid, update the elements.
    if (imageObject && imageObject.src && imageObject.alt) {
        mainImage.src = imageObject.src;
        mainImage.alt = imageObject.alt;
        imageDescription.textContent = imageObject.alt;
    }
}

// Function to handle thumbnail clicks.
function handleThumbnailClick(event) {
    // 3a. Event delegation: Check if the clicked element is a list item or a child image.
    // Use closest() to get the parent li element.
    const clickedThumbnail = event.target.closest('li');

    // Conditional check to ensure a valid thumbnail was clicked.
    if (!clickedThumbnail) {
        return; // Exit if the click was not on a list item.
    }

    // 3b. Remove 'active' class from the previous thumbnail.
    const currentActive = document.querySelector('.thumbnail-list .active');
    if (currentActive) {
        currentActive.classList.remove('active');
    }

    // 3c. Add 'active' class to the newly clicked thumbnail.
    clickedThumbnail.classList.add('active');

    // 3d. Get the index of the clicked thumbnail.
    // The index is the data-index attribute we set during thumbnail creation.
    const imageIndex = clickedThumbnail.dataset.index;

    // 3e. Use the index to get the corresponding image data from our array.
    const selectedImage = images[imageIndex];

    // 3f. Call the function to update the main display.
    updateMainImage(selectedImage);
}

// 4. Initialization: Create thumbnails and set up the initial state.
function initializeGallery() {
    // Loop through the 'images' array to create and append thumbnails.
    images.forEach((image, index) => {
        // Create the list item and image elements.
        const li = document.createElement('li');
        const img = document.createElement('img');

        // Set the attributes of the image.
        img.src = image.src;
        img.alt = image.alt;

        // Set a custom data attribute to store the index. This is useful for lookup later.
        li.dataset.index = index;

        // Append the image to the list item.
        li.appendChild(img);
        // Append the list item to the thumbnail list.
        thumbnailList.appendChild(li);

        // Add an event listener to each list item.
        li.addEventListener('click', handleThumbnailClick);
    });

    // Set the initial main image to the first image in the array.
    if (images.length > 0) {
        updateMainImage(images[0]);
        // Also set the first thumbnail as active by default.
        const firstThumbnail = thumbnailList.querySelector('li');
        if (firstThumbnail) {
            firstThumbnail.classList.add('active');
        }
    }
}

// 5. Start the gallery when the script loads.
initializeGallery();
