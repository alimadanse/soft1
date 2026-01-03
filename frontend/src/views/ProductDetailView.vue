<template>
  <section dir="rtl" lang="fa" class="min-h-screen bg-slate-50">
    <div class="mx-auto w-full max-w-5xl px-6 py-10">
      <div v-if="product" class="grid gap-8 md:grid-cols-2">
        <div class="overflow-hidden rounded-3xl bg-white shadow-sm">
          <img
            v-if="product.image"
            :src="product.image"
            :alt="product.name"
            class="h-full w-full object-cover"
          />
          <div
            v-else
            class="flex h-96 items-center justify-center text-sm text-slate-400"
          >
            بدون تصویر
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <div>
            <p class="text-xs uppercase tracking-wide text-slate-500">
              {{ product.category_name || "بدون دسته‌بندی" }}
            </p>
            <h1 class="mt-2 text-3xl font-semibold text-slate-900">
              {{ product.name }}
            </h1>
            <p class="mt-2 text-sm text-slate-600">
              {{ product.description }}
            </p>
          </div>
          <div class="flex flex-wrap gap-2 text-xs text-slate-600">
            <span class="rounded-full bg-white px-3 py-1 shadow-sm">
              سایز: {{ product.size }}
            </span>
            <span class="rounded-full bg-white px-3 py-1 shadow-sm">
              رنگ: {{ product.color }}
            </span>
            <span class="rounded-full bg-white px-3 py-1 shadow-sm">
              موجودی: {{ product.stock }}
            </span>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-2xl font-semibold text-slate-900">
              {{ formatPrice(product.price) }} تومان
            </span>
            <button
              class="rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              @click="cart.addToCart(product)"
            >
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </div>
      <div v-else class="text-sm text-slate-500">در حال بارگذاری محصول...</div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useCartStore } from "@/stores/cart";

const route = useRoute();
const cart = useCartStore();

onMounted(async () => {
  if (!cart.products.length) {
    await cart.fetchProducts();
  }
});

const product = computed(() =>
  cart.products.find((item) => String(item.id) === String(route.params.id))
);

const formatPrice = (value) => {
  const price = Number(value);
  if (Number.isNaN(price)) {
    return "0.00";
  }
  return price.toFixed(2);
};
</script>
