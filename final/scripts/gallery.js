
import { escapeHTML } from './utils.js';

const designGrid = document.querySelector('#design-grid');
const categoryFilter = document.querySelector('#category-filter');
const galleryStatus = document.querySelector('#gallery-status');
const designDialog = document.querySelector('#design-dialog');
const dialogContent = document.querySelector('#dialog-content');
const closeDialogButton = document.querySelector('.dialog-close');

const FAVORITES_KEY = 'nailStudioFavorites';

let designs = [];
let favorites = [];

try {
  favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
} catch (error) {
  console.error('Could not read saved favorites:', error);
  favorites = [];
}

// Load designs from the JSON file
async function loadDesigns() {
  try {
    const response = await fetch('data/designs.json');

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    designs = await response.json();

    if (!Array.isArray(designs)) {
      throw new Error('The design data format is invalid.');
    }

    displayDesigns(designs);
  } catch (error) {
    console.error('Error loading designs:', error);

    designGrid.innerHTML =
      '<p class="loading-message">Sorry, the designs could not be loaded. Please try again later.</p>';

    galleryStatus.textContent = 'There was a problem loading the gallery.';
  }
}

// Display design cards
function displayDesigns(items) {
  if (items.length === 0) {
    designGrid.innerHTML =
      '<p class="loading-message">No designs found in this category.</p>';

    galleryStatus.textContent = 'No designs match your selection.';
    return;
  }

  designGrid.innerHTML = items.map((design) => {
    const isFavorite = favorites.includes(design.id);

    return `
      <article class="design-card">
        <button
          class="design-open"
          type="button"
          data-id="${escapeHTML(design.id)}"
          aria-label="View ${escapeHTML(design.title)} details"
        >
          <img
            src="${escapeHTML(design.image)}"
            alt="${escapeHTML(design.title)}"
            loading="lazy"
          >
          <span class="design-category">${escapeHTML(design.category)}</span>
          <h2>${escapeHTML(design.title)}</h2>
        </button>

        <button
          class="favorite-button"
          type="button"
          data-favorite="${escapeHTML(design.id)}"
          aria-pressed="${isFavorite}"
        >
          ${isFavorite ? 'Remove favorite' : 'Save favorite'}
        </button>
      </article>
    `;
  }).join('');

  galleryStatus.textContent =
    `Showing ${items.length} nail design${items.length === 1 ? '' : 's'}.`;
}

// Filter designs by category
function filterDesigns() {
  const selectedCategory = categoryFilter.value;

  const filteredDesigns = selectedCategory === 'all'
    ? designs
    : designs.filter((design) => design.category === selectedCategory);

  displayDesigns(filteredDesigns);
}

// Save or remove a favorite
function toggleFavorite(designId) {
  if (favorites.includes(designId)) {
    favorites = favorites.filter((id) => id !== designId);
  } else {
    favorites.push(designId);
  }

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Could not save favorites:', error);
    galleryStatus.textContent = 'Your favorites could not be saved.';
  }

  filterDesigns();
}

// Open design details in the dialog
function openDesignDialog(designId) {
  const design = designs.find((item) => item.id === designId);

  if (!design) return;

  const tags = design.tags
    .map((tag) => `<li>${escapeHTML(tag)}</li>`)
    .join('');

  dialogContent.innerHTML = `
    <img
      src="${escapeHTML(design.image)}"
      alt="${escapeHTML(design.title)}"
    >
    <p class="design-category">${escapeHTML(design.category)}</p>
    <h2 id="dialog-title">${escapeHTML(design.title)}</h2>
    <p>${escapeHTML(design.description)}</p>
    <ul>${tags}</ul>
  `;

  designDialog.showModal();
}

// Handle clicks inside the gallery
designGrid.addEventListener('click', (event) => {
  const favoriteButton = event.target.closest('[data-favorite]');
  const designButton = event.target.closest('[data-id]');

  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }

  if (designButton) {
    openDesignDialog(designButton.dataset.id);
  }
});

// Listen for category changes
categoryFilter.addEventListener('change', filterDesigns);

// Close dialog with the close button
closeDialogButton.addEventListener('click', () => {
  designDialog.close();
});

// Close dialog when clicking outside its content
designDialog.addEventListener('click', (event) => {
  if (event.target === designDialog) {
    designDialog.close();
  }
});

// Start the gallery
loadDesigns();
