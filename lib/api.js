// Simple frontend-only API service layer using mock data.
// Replace implementations with real HTTP calls when backend is available.

const MOCK_MENU = [
  {
    id: "1",
    name: "Margherita Pizza",
    description: "Classic pizza with fresh mozzarella, basil & tomato sauce.",
    price: 12.5,
    category: "Pizza",
    image:
      "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Vegetarian", "Best Seller"]
  },
  {
    id: "2",
    name: "Spicy Chicken Burger",
    description: "Crispy chicken patty with spicy mayo and fresh lettuce.",
    price: 10.0,
    category: "Burgers",
    image:
      "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Spicy"]
  },
  {
    id: "3",
    name: "Penne Alfredo",
    description: "Creamy Alfredo sauce with parmesan and grilled chicken.",
    price: 14.0,
    category: "Pasta",
    image:
      "https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["New"]
  },
  {
    id: "4",
    name: "Caesar Salad",
    description: "Crisp romaine lettuce, croutons and parmesan dressing.",
    price: 9.0,
    category: "Salads",
    image:
      "https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Healthy", "Vegetarian"]
  }
];

const MOCK_ORDERS_KEY = "eatout_orders";

export async function loginApi({ email, password }) {
  // Simulate login - **replace with real API call**
  await new Promise((r) => setTimeout(r, 500));
  if (!email || !password) {
    throw new Error("Invalid credentials");
  }
  return {
    token: "mock-jwt-token-" + Math.random().toString(36).slice(2),
    user: {
      id: "u1",
      name: "Food Lover",
      email
    }
  };
}

export async function signupApi({ name, email, password }) {
  // Simulate signup - **replace with real API call**
  await new Promise((r) => setTimeout(r, 600));
  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }
  return loginApi({ email, password });
}

export async function fetchMenu(filters = {}) {
  await new Promise((r) => setTimeout(r, 300));
  const { category, search } = filters;
  let data = [...MOCK_MENU];
  if (category && category !== "All") {
    data = data.filter((item) => item.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    data = data.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }
  return data;
}

export async function fetchFoodById(id) {
  await new Promise((r) => setTimeout(r, 250));
  const item = MOCK_MENU.find((i) => i.id === id);
  if (!item) throw new Error("Item not found");
  return item;
}

export async function placeOrder({ items, address, paymentMethod, user }) {
  await new Promise((r) => setTimeout(r, 700));
  if (!items?.length) throw new Error("No items in cart");

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 3.5;
  const total = subtotal + deliveryFee;

  const order = {
    id: "ORD-" + Date.now(),
    createdAt: new Date().toISOString(),
    status: "Preparing",
    items,
    address,
    paymentMethod,
    subtotal,
    deliveryFee,
    total
  };

  if (typeof window !== "undefined") {
    const existingRaw = window.localStorage.getItem(MOCK_ORDERS_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : {};
    const userOrders = existing[user.id] || [];
    const next = {
      ...existing,
      [user.id]: [order, ...userOrders]
    };
    window.localStorage.setItem(MOCK_ORDERS_KEY, JSON.stringify(next));
  }

  return order;
}

export async function fetchOrders(userId) {
  await new Promise((r) => setTimeout(r, 300));
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(MOCK_ORDERS_KEY);
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return parsed[userId] || [];
}

