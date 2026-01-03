<template>
  <section dir="rtl" lang="fa" class="min-h-screen bg-slate-50">
    <div class="mx-auto w-full max-w-4xl px-6 py-10">
      <h1 class="text-2xl font-semibold text-slate-900">خلاصه پرداخت</h1>
      <div class="mt-6 grid gap-6 md:grid-cols-5">
        <div class="md:col-span-3">
          <div
            v-for="item in cart.cartItems"
            :key="item.product.id"
            class="mb-4 rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-base font-semibold text-slate-900">
                  {{ item.product.name }}
                </h2>
                <p class="text-xs text-slate-500">
                  {{ item.product.size }} · {{ item.product.color }}
                </p>
              </div>
              <span class="text-sm font-semibold text-slate-900">
                {{ formatPrice(item.price * item.quantity) }} تومان
              </span>
            </div>
            <p class="mt-1 text-xs text-slate-500">
              تعداد: {{ item.quantity }} · {{ formatPrice(item.price) }} تومان برای هر عدد
            </p>
          </div>
        </div>
        <div class="md:col-span-2">
          <div
            v-if="successMessage"
            class="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            {{ successMessage }}
          </div>
          <div
            v-else-if="errorMessage"
            class="mb-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
          >
            {{ errorMessage }}
          </div>
          <div
            v-if="!cart.isAuthenticated"
            class="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600"
          >
            <p>Sign in to place your order.</p>
            <RouterLink
              to="/login"
              class="mt-2 inline-flex text-sm font-semibold text-slate-900"
            >
              Go to login
            </RouterLink>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <div class="flex items-center justify-between text-sm text-slate-600">
              <span>تعداد اقلام</span>
              <span>{{ cart.cartCount }}</span>
            </div>
            <div class="mt-2 flex items-center justify-between text-sm text-slate-600">
              <span>ارسال</span>
              <span>۰ تومان</span>
            </div>
            <div class="mt-2 flex items-center justify-between text-sm text-slate-600">
              <span>مالیات</span>
              <span>۰ تومان</span>
            </div>
            <div class="mt-4 flex items-center justify-between text-lg font-semibold text-slate-900">
              <span>مجموع</span>
              <span>{{ formatPrice(cart.cartTotal) }} تومان</span>
            </div>
            <button
              class="mt-5 w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="!cart.cartItems.length || !cart.isAuthenticated || isSubmitting"
              @click="handlePlaceOrder"
            >
              ثبت سفارش
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();
const router = useRouter();

const isSubmitting = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const parseOrderError = (error) => {
  if (error?.response?.data) {
    const data = error.response.data;
    if (typeof data === "string") {
      return data;
    }
    if (data.detail) {
      return data.detail;
    }
    if (data.items) {
      return "Some items are no longer available.";
    }
  }
  return error?.message || "Unable to place the order.";
};

const handlePlaceOrder = async () => {
  errorMessage.value = "";
  successMessage.value = "";
  if (!cart.isAuthenticated) {
    router.push({ name: "login" });
    return;
  }
  if (!cart.cartItems.length) {
    errorMessage.value = "Your cart is empty.";
    return;
  }
  isSubmitting.value = true;
  try {
    const order = await cart.placeOrder();
    successMessage.value = `Order #${order.id} placed successfully.`;
  } catch (error) {
    errorMessage.value = parseOrderError(error);
  } finally {
    isSubmitting.value = false;
  }
};

const formatPrice = (value) => {
  const price = Number(value);
  if (Number.isNaN(price)) {
    return "0.00";
  }
  return price.toFixed(2);
};
</script>
