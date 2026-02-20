<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="one-post-wrapper">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div v-if="loading" class="loading-wrapper">
      <PostSkeleton v-for="n in 1" :key="n" />
    </div>

    <div v-else class="one-post-card">
      <h2 class="one-post-title">{{ post.title }}</h2>

      <div class="one-post-content" v-html="post.content"></div>

      <div class="post-footer">
        <small class="date">
          {{ formatDate(post.created_at) }}
        </small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";
import PostSkeleton from "./PostSkeleton.vue";

const route = useRoute();
const post = ref(null);
const loading = ref(true);

const sidebarOpen = ref(false);
const toggleSidebar = () => (sidebarOpen.value = !sidebarOpen.value);

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

onMounted(async () => {
  try {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/post/${route.params.id}`
    );
    post.value = res.data;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.one-post-wrapper {
  min-height: 100vh;
  padding-top: 100px;
  padding-bottom: 20px;
  background-color: #2f3e46;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.loading-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  margin-top: 100px;
  margin-left: 200px;
}

.one-post-card {
  background: #f5f5f0;
  max-width: 720px;
  width: 100%;
  padding: 35px;
  border-radius: 14px;
  margin-left: 200px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.one-post-title {
  margin-bottom: 20px;
  font-weight: 600;
}

.one-post-content {
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 30px;
}

.post-footer {
  text-align: right;
}

.date {
  color: #2f3e46;
  font-size: 14px;
}
</style>
