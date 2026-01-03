<template>
  <div dir="rtl" lang="fa" class="min-h-screen bg-white text-slate-900">
    <header class="border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav class="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="text-lg font-semibold text-slate-900">
          فروشگاه پوشاک
        </RouterLink>
        <div class="flex items-center gap-4 text-sm font-semibold text-slate-700">
          <RouterLink to="/" class="hover:text-slate-900">خانه</RouterLink>
          <RouterLink to="/cart" class="hover:text-slate-900">سبد خرید</RouterLink>
          <RouterLink to="/checkout" class="hover:text-slate-900">پرداخت</RouterLink>
          <RouterLink v-if="!cart.isAuthenticated" to="/login" class="hover:text-slate-900">ورود</RouterLink>
          <RouterLink v-if="!cart.isAuthenticated" to="/register" class="hover:text-slate-900">ثبت‌نام</RouterLink>
          <button
            v-if="cart.isAuthenticated"
            class="text-sm font-semibold text-slate-700 hover:text-slate-900"
            @click="handleLogout"
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from "vue-router";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();

const handleLogout = () => {
  cart.logout();
};
</script>
