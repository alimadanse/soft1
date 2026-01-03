<template>
  <section
    dir="rtl"
    lang="fa"
    class="min-h-screen bg-gradient-to-b from-slate-50 via-white to-amber-50"
  >
    <div class="mx-auto w-full max-w-6xl px-6 py-10">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-xs uppercase tracking-[0.2em] text-slate-500">
            کالکشن تازه فصل
          </p>
          <h1 class="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
            پوشاک مدرن برای استایل روزمره
          </h1>
          <p class="mt-2 max-w-xl text-sm text-slate-600">
            قطعات منتخب با برش‌های مینیمال، بافت‌های لطیف و رنگ‌های قابل
            استفاده در هر موقعیت.
          </p>
        </div>
        <div class="grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <label class="text-xs font-semibold uppercase text-slate-500">
            دسته‌بندی
            <select
              v-model="selectedCategory"
              class="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
            >
              <option value="">همه</option>
              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </label>
          <label class="text-xs font-semibold uppercase text-slate-500">
            سایز
            <select
              v-model="selectedSize"
              class="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
            >
              <option value="">همه</option>
              <option v-for="size in sizes" :key="size" :value="size">
                {{ size }}
              </option>
            </select>
          </label>
        </div>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard v-for="product in cart.filteredProducts" :key="product.id" :product="product" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from "vue";
import ProductCard from "@/components/ProductCard.vue";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();

onMounted(() => {
  if (!cart.products.length) {
    cart.fetchProducts();
  }
});

const categories = computed(() => {
  const map = new Map();
  cart.products.forEach((product) => {
    if (product.category && !map.has(product.category)) {
      map.set(
        product.category,
        product.category_name || `دسته ${product.category}`
      );
    }
  });
  return Array.from(map, ([id, name]) => ({ id, name }));
});

const sizes = computed(() => {
  const set = new Set();
  cart.products.forEach((product) => {
    if (product.size) {
      set.add(product.size);
    }
  });
  return Array.from(set);
});

const selectedCategory = computed({
  get: () => (cart.filters.categoryId ? String(cart.filters.categoryId) : ""),
  set: (value) => {
    cart.setFilters({ categoryId: value ? Number(value) : null });
  },
});

const selectedSize = computed({
  get: () => cart.filters.size,
  set: (value) => {
    cart.setFilters({ size: value });
  },
});
</script>
