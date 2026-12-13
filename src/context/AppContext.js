import React, { createContext, useContext, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/mock';

const AppContext = createContext(null);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(PRODUCTS);
  const [cart, setCart] = useState([]); // [{ productId, qty }]
  const [favorites, setFavorites] = useState([]); // [productId]
  const [orders, setOrders] = useState([]);

  // Autenticação (simulada). Os erros são chaves de tradução.
  const login = (email, password) => {
    if (!email || !password) return { ok: false, error: 'auth.err.fillLogin' };
    if (!EMAIL_REGEX.test(email)) return { ok: false, error: 'auth.err.email' };
    const name = email.split('@')[0];
    const u = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
    setUser(u);
    return { ok: true, user: u };
  };

  const register = (name, email, password) => {
    if (!name || !email || !password) return { ok: false, error: 'auth.err.fillAll' };
    if (!EMAIL_REGEX.test(email)) return { ok: false, error: 'auth.err.email' };
    if (password.length < 6) return { ok: false, error: 'auth.err.password' };
    const u = { name, email };
    setUser(u);
    return { ok: true, user: u };
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const getProduct = (id) => products.find((p) => p.id === id);

  // Carrinho
  const addToCart = (productId) => {
    setCart((prev) => {
      const item = prev.find((i) => i.productId === productId);
      if (item) {
        return prev.map((i) => (i.productId === productId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { productId, qty: 1 }];
    });
  };

  const updateQty = (productId, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.productId !== productId)
        : prev.map((i) => (i.productId === productId ? { ...i, qty } : i))
    );
  };

  const removeFromCart = (productId) =>
    setCart((prev) => prev.filter((i) => i.productId !== productId));

  const cartItems = useMemo(
    () =>
      cart
        .map((i) => ({ ...i, product: products.find((p) => p.id === i.productId) }))
        .filter((i) => i.product),
    [cart, products]
  );

  const cartTotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // Favoritos
  const toggleFavorite = (productId) =>
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  const isFavorite = (productId) => favorites.includes(productId);

  // Anúncios
  const addProduct = (data) => {
    const id = 'u' + Date.now();
    const product = {
      id,
      title: data.title,
      description: data.description,
      price: Number(data.price),
      category: data.category,
      condition: data.condition,
      location: data.location,
      image: `https://picsum.photos/seed/${id}/600/600`,
      seller: { name: user?.name || '-', rating: 5, phone: data.phone || '' },
      ownerEmail: user?.email,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const removeProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    setFavorites((prev) => prev.filter((id) => id !== productId));
  };

  const myProducts = products.filter((p) => user && p.ownerEmail === user.email);

  // Encomendas
  const placeOrder = (shipping) => {
    const order = {
      id: 'ENC-' + String(Date.now()).slice(-6),
      items: cartItems.map((i) => ({
        productId: i.productId,
        product: i.product,
        price: i.product.price,
        qty: i.qty,
      })),
      subtotal: cartTotal,
      deliveryFee: shipping.deliveryFee,
      total: cartTotal + shipping.deliveryFee,
      shipping,
      status: 'pending',
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const value = {
    user,
    login,
    register,
    logout,
    products,
    getProduct,
    cartItems,
    cartTotal,
    cartCount,
    addToCart,
    updateQty,
    removeFromCart,
    favorites,
    toggleFavorite,
    isFavorite,
    addProduct,
    removeProduct,
    myProducts,
    orders,
    placeOrder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser usado dentro de AppProvider');
  return ctx;
}
