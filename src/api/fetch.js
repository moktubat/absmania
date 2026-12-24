import { request } from "./client";

const post = (path, body, options) =>
  request(path, { method: "POST", body, ...options });

// ========== contact & newsletter =============
export const sendNotes = (contactInfo) => post("/contact-us", contactInfo);
export const subscribeNewsletter = (email) => post("/newsletter", { email });

// ================== blogs ====================
export const getAllBlogs = () => request("/blogs");
export const getBlog = (id) => request(`/blog/${id}`);

// ================== workOuts ====================
export const getAllWorkOuts = () => request("/workOuts");
export const getWorkOut = (id) => request(`/workOut/${id}`);

// ================== trainers, recipes, testimonials ====================
export const getAllTrainers = () => request("/trainers");
export const getAllRecipes = () => request("/recipes");
export const getAllTestimonials = () => request("/testimonials");

// ================== shop products apis ====================
export const getAllShopProducts = () => request("/products");

// The server knows whose cart and workout log to use from the login token.

// ================== cart apis ====================
export const getCart = () => request("/carts", { auth: true });

export const addToCart = (productId) =>
  post("/carts", { productId }, { auth: true });

export const removeFromCart = (id) =>
  request(`/carts/${id}`, { method: "DELETE", auth: true });

// ================== workout log apis ====================
export const getActivities = () => request("/activities", { auth: true });

export const addActivity = (activity) =>
  post("/activities", activity, { auth: true });

export const removeActivity = (id) =>
  request(`/activities/${id}`, { method: "DELETE", auth: true });
