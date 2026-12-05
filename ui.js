export function renderProducts(products, container, emptyState) {
  container.innerHTML = '';

  if (products.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  const cards = products.map((product) => {
    const article = document.createElement('article');
    article.className = 'product-card';

    const title = document.createElement('h2');
    title.textContent = product.name;

    const category = document.createElement('p');
    category.className = 'product-category';
    category.textContent = product.category;

    const price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = formatPrice(product.price);

    article.append(title, category, price);
    return article;
  });

  container.append(...cards);
}

export function fillCategories(products, select) {
  const categories = [...new Set(products.map((product) => product.category))].sort();

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    select.append(option);
  });
}

export function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  }).format(price);
}
