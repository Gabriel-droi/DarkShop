// 🟢 FIX: Detecta automáticamente si estás en navegador web o en celular/emulador
const BASE_URL = typeof window !== 'undefined' && window.location.hostname === 'localhost'
  ? "http://localhost:3000"
  : "http://192.168.1.37:3000"; // Asegúrate de que esta sea la IP de tu PC

// Guarda el token en memoria
let authToken: string | null = null;

export function setToken(token: string) {
  authToken = token;
}

function headers() {
  return {
    "Content-Type": "application/json",
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
  };
}

// ─── AUTH ───────────────────────────────────────────
export async function loginApi(email: string, password: string) {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en loginApi:", error);
    throw error;
  }
}

export async function registerApi(name: string, email: string, password: string) {
  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ name, email, password }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en registerApi:", error);
    throw error;
  }
}

// ─── PRODUCTOS ──────────────────────────────────────
export async function getProducts(params?: {
  category?: string;
  search?: string;
  sort?: string;
}) {
  try {
    const query = params ? new URLSearchParams(params as any).toString() : '';
    const res = await fetch(`${BASE_URL}/products?${query}`, { headers: headers() });
    return await res.json();
  } catch (error) {
    console.error("Error en getProducts:", error);
    throw error;
  }
}

export async function getProductById(id: string) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, { headers: headers() });
    return await res.json();
  } catch (error) {
    console.error("Error en getProductById:", error);
    throw error;
  }
}

export async function getCategories() {
  try {
    const res = await fetch(`${BASE_URL}/products/categories`, { headers: headers() });
    return await res.json();
  } catch (error) {
    console.error("Error en getCategories:", error);
    throw error;
  }
}

// ─── CARRITO ────────────────────────────────────────
export async function getCart() {
  try {
    const res = await fetch(`${BASE_URL}/cart`, { headers: headers() });
    return await res.json();
  } catch (error) {
    console.error("Error en getCart:", error);
    throw error;
  }
}

export async function addToCart(productId: string, qty = 1, color?: string, size?: string) {
  try {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ productId, qty, color, size }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en addToCart:", error);
    throw error;
  }
}

export async function removeFromCart(itemId: string) {
  try {
    const res = await fetch(`${BASE_URL}/cart/${itemId}`, {
      method: "DELETE",
      headers: headers(),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en removeFromCart:", error);
    throw error;
  }
}

// ─── PEDIDOS ────────────────────────────────────────
export async function getOrders() {
  try {
    const res = await fetch(`${BASE_URL}/orders`, { headers: headers() });
    return await res.json();
  } catch (error) {
    console.error("Error en getOrders:", error);
    throw error;
  }
}

export async function createOrder(items: any[], total: number, address?: string, paymentMethod?: string) {
  try {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ items, total, address, paymentMethod }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en createOrder:", error);
    throw error;
  }
}

// ─── CHATBOT ────────────────────────────────────────
export async function sendChatMessage(message: string, conversationId?: string) {
  try {
    const res = await fetch(`${BASE_URL}/chat`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ message, conversationId }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error en sendChatMessage:", error);
    throw error;
  }
}