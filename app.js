import { products } from './data.js';
import { fillCategories, renderProducts } from './ui.js';

const searchInput = document.querySelector('#searchInput');
const categorySelect = document.querySelector('#categorySelect');
const sortSelect = document.querySelector('#sortSelect');
const resetButton = document.querySelector('#resetButton');
const productList = document.querySelector('#productList');
const emptyState = document.querySelector('#emptyState');

fillCategories(products, categorySelect);
updateCatalog();

searchInput.addEventListener('input', updateCatalog);
categorySelect.addEventListener('change', updateCatalog);
sortSelect.addEventListener('change', updateCatalog);
resetButton.addEventListener('click', resetFilters);

function updateCatalog() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;
  const selectedSort = sortSelect.value;

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchText);
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => selectedSort === 'asc' ? a.price - b.price : b.price - a.price);

  renderProducts(filteredProducts, productList, emptyState);
}

function resetFilters() {
  searchInput.value = '';
  categorySelect.value = 'all';
  sortSelect.value = 'asc';
  updateCatalog();
}
