const fs = require('fs');
const path = require('path');

const viewports = [
  { name: 'mobile-320', width: 320, height: 720 },
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-430', width: 430, height: 932 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'desktop-site-980', width: 980, height: 720 },
  { name: 'laptop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'wide-1920', width: 1920, height: 1080 },
];

const buyer = {
  _id: 'test-buyer',
  name: 'Synthetic Buyer',
  email: 'buyer@example.test',
  token: 'playwright-test-token',
  isAdmin: false,
  isAdminSeller: false,
};

const seller = {
  ...buyer,
  _id: 'test-seller',
  name: 'Synthetic Seller',
  email: 'seller@example.test',
  isAdminSeller: true,
};

const admin = {
  ...buyer,
  _id: 'test-admin',
  name: 'Synthetic Admin',
  email: 'admin@example.test',
  isAdmin: true,
  isAdminSeller: true,
};

const product = {
  _id: 'test-product',
  name: 'Handwoven Test Basket',
  brand: 'Synthetic Artisan',
  category: 'Home Décor',
  image: '/uploads/test-product.jpg',
  description: 'A locally generated test description for responsive layout checks.',
  price: 1299,
  rating: 4.8,
  numReviews: 2,
  countInStock: 8,
  reviews: [
    {
      _id: 'test-review',
      name: 'Synthetic Buyer',
      rating: 5,
      comment: 'A synthetic review used only by the local browser fixture.',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  ],
};

const order = {
  _id: 'test-order-12345678',
  user: { _id: buyer._id, name: buyer.name, email: buyer.email },
  orderItems: [{ ...product, product: product._id, qty: 1 }],
  shippingAddress: {
    address: '123 Test Street',
    city: 'Testville',
    postalCode: '12345',
    country: 'Testland',
  },
  paymentMethod: 'COD',
  itemsPrice: '1299.00',
  shippingPrice: '0.00',
  totalPrice: '1299.00',
  isPaid: true,
  paidAt: '2026-01-01T00:00:00.000Z',
  isDelivered: true,
  deliveredAt: '2026-01-02T00:00:00.000Z',
  createdAt: '2026-01-01T00:00:00.000Z',
};

const users = [buyer, seller, admin].map(({ token, ...user }) => user);
const products = [product, { ...product, _id: 'test-product-2', name: 'Blue Pottery Bowl' }];
const relatedProducts = [
  { ...product, _id: 'related-product-1', name: 'Similar Woven Basket', category: product.category },
  { ...product, _id: 'related-product-2', name: 'Similar Craft Tray', category: product.category },
];
const orders = [order];

const article = {
  slug: 'synthetic-article',
  title: 'Synthetic Craft Journal',
  category: 'Craft stories',
  date: '2026-01-01T00:00:00.000Z',
  description: 'A short synthetic article description for visual testing.',
  image: { fields: { file: { url: 'https://images.ctfassets.net/test/article.jpg' } } },
  content: {
    nodeType: 'document',
    data: {},
    content: [{
      nodeType: 'paragraph',
      data: {},
      content: [{ nodeType: 'text', value: 'Synthetic article body used by local responsive checks.', marks: [], data: {} }],
    }],
  },
};

const contentfulEntry = {
  sys: { id: 'synthetic-article-entry' },
  fields: article,
};

const routes = [
  { name: 'home', path: '/', role: 'public', ready: '.product_card', fullPage: true },
  { name: 'product-listing', path: '/search/handmade', role: 'public', ready: '.product_card' },
  { name: 'product-listing-page', path: '/search/handmade/page/2', role: 'public', ready: '.product_card' },
  { name: 'home-page', path: '/page/2', role: 'public', ready: '.product_card' },
  { name: 'product-details', path: '/product/test-product', role: 'public', ready: '.product-screen-layout' },
  { name: 'cart', path: '/cart', role: 'public', ready: '.cart-screen-layout' },
  { name: 'cart-product', path: '/cart/test-product', role: 'public', ready: '.cart-screen-layout' },
  { name: 'shipping', path: '/shipping', role: 'public', ready: 'main form' },
  { name: 'payment', path: '/payment', role: 'public', ready: '.payment-options' },
  { name: 'place-order', path: '/placeorder', role: 'public', ready: '.place-order-layout', checkoutFlow: true },
  { name: 'profile-order-history', path: '/profile', role: 'buyer', ready: 'h2' },
  { name: 'order-details', path: '/order/test-order-12345678', role: 'buyer', ready: 'main h1' },
  { name: 'blog-listing', path: '/blog', role: 'public', ready: '.blog' },
  { name: 'blog-article', path: '/blog/synthetic-article', role: 'public', ready: '.single-blog-content' },
  { name: 'login', path: '/login', role: 'public', ready: 'main form' },
  { name: 'register', path: '/register', role: 'public', ready: 'main form' },
  { name: 'admin-users', path: '/admin/userlist', role: 'admin', ready: '.table' },
  { name: 'admin-user-edit', path: '/admin/user/test-buyer/edit', role: 'admin', ready: 'main form' },
  { name: 'seller-products', path: '/admin/productlist', role: 'seller', ready: '.table' },
  { name: 'seller-products-page', path: '/admin/productlist/2', role: 'seller', ready: '.table' },
  { name: 'seller-product-edit', path: '/admin/product/test-product/edit', role: 'seller', ready: 'main form' },
  { name: 'admin-orders', path: '/admin/orderlist', role: 'admin', ready: '.table' },
];

function userForRole(role) {
  if (role === 'admin') return admin;
  if (role === 'seller') return seller;
  if (role === 'buyer') return buyer;
  return null;
}

function storageForRole(role) {
  return {
    userInfo: userForRole(role),
    cartItems: [{
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      qty: 1,
      countInStock: product.countInStock,
    }],
    shippingAddress: {
      address: '123 Test Street',
      city: 'Testville',
      postalCode: '12345',
      country: 'Testland',
    },
  };
}

async function installApiFixtures(page, mutatingRequests = []) {
  const imageBytes = fs.readFileSync(path.resolve(__dirname, '../src/assets/images/about-img.jpg'));

  await page.route('**/uploads/**', (route) => route.fulfill({ body: imageBytes, contentType: 'image/jpeg' }));
  await page.route('**/images.ctfassets.net/**', (route) => route.fulfill({ body: imageBytes, contentType: 'image/jpeg' }));
  await page.route('**/cdn.contentful.com/**', (route) => route.fulfill({
    contentType: 'application/json',
    body: JSON.stringify({ items: [contentfulEntry] }),
  }));

  await page.route('**/api/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const pathname = url.pathname;

    if (request.method() !== 'GET') {
      mutatingRequests.push(`${request.method()} ${pathname}`);
      return route.fulfill({ status: 405, contentType: 'application/json', body: JSON.stringify({ message: 'Mutation blocked by e2e fixtures' }) });
    }

    if (pathname === '/api/products/top') {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(products) });
    }
    if (pathname === '/api/products/seller') {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ products, page: 1, pages: 1 }) });
    }
    if (pathname === '/api/products') {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ products, page: 1, pages: 1 }) });
    }
    if (/^\/api\/products\/[^/]+\/related$/.test(pathname)) {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(relatedProducts) });
    }
    if (/^\/api\/products\/[^/]+$/.test(pathname)) {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(product) });
    }
    if (pathname === '/api/users/profile' || pathname === '/api/users/test-buyer') {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(buyer) });
    }
    if (pathname === '/api/users') {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(users) });
    }
    if (/^\/api\/users\/[^/]+$/.test(pathname)) {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(buyer) });
    }
    if (pathname === '/api/orders/myorders' || pathname === '/api/orders') {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(orders) });
    }
    if (/^\/api\/orders\/[^/]+$/.test(pathname)) {
      return route.fulfill({ contentType: 'application/json', body: JSON.stringify(order) });
    }
    if (pathname === '/api/config/paypal') {
      return route.fulfill({ contentType: 'text/plain', body: 'synthetic-paypal-client' });
    }
    return route.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ message: `No e2e fixture for ${pathname}` }) });
  });
}

async function setLocalSession(page, role) {
  const state = storageForRole(role);
  await page.evaluate((values) => {
    localStorage.setItem('cartItems', JSON.stringify(values.cartItems));
    localStorage.setItem('shippingAddress', JSON.stringify(values.shippingAddress));
    if (values.userInfo) localStorage.setItem('userInfo', JSON.stringify(values.userInfo));
    else localStorage.removeItem('userInfo');
  }, state);
}

async function openRoute(page, route) {
  await setLocalSession(page, route.role);

  if (route.checkoutFlow) {
    await page.goto('/payment', { waitUntil: 'domcontentloaded' });
    await page.locator('input[name="paymentMethod"][value="COD"]').check();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForURL('**/placeorder');
  } else {
    await page.goto(route.path, { waitUntil: 'domcontentloaded' });
  }

  await page.locator('main').waitFor();
  await page.locator(route.ready).first().waitFor({ state: 'visible', timeout: 15000 });
}

module.exports = { viewports, routes, products, installApiFixtures, openRoute, setLocalSession };
