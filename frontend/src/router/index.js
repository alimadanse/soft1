import { createRouter, createWebHistory } from "vue-router";

import CartView from "@/views/CartView.vue";
import CheckoutView from "@/views/CheckoutView.vue";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import ProductDetailView from "@/views/ProductDetailView.vue";
import RegisterView from "@/views/RegisterView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/products/:id", name: "product-detail", component: ProductDetailView },
  { path: "/cart", name: "cart", component: CartView },
  { path: "/checkout", name: "checkout", component: CheckoutView },
  { path: "/login", name: "login", component: LoginView },
  { path: "/register", name: "register", component: RegisterView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
