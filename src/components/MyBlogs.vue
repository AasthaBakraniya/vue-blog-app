<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="dashboard">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="content">
      <div class="posts-container">
        <p v-if="loading" class="text-center empty-text">Loading posts...</p>

        <p v-if="!loading && posts.length === 0" class="text-center empty-text">
          No posts available.
        </p>

        <router-link
          v-for="post in posts"
          :key="post.id"
          :to="`/post/${post.id}`"
          class="post-link"
        >
          <div class="post-card">
            <div class="post-header">
              <strong>{{ post.user.username }}</strong>
            </div>

            <div class="post-body">
              <h5>{{ post.title }}</h5>

              <div
                class="post-content"
                v-html="truncate(post.content, 180)"
              ></div>

              <span class="post-date">
                {{ formatDate(post.created_at) }}
              </span>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";

const sidebarOpen = ref(false);
const posts = ref([]);
const loading = ref(true);

function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value;
}

function truncate(text, length) {
  if (!text) return "";
  return text.length > length ? text.substring(0, length) + "..." : text;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

async function fetchPosts() {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`);
    posts.value = res.data.data || res.data;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchPosts);
</script>

<style scoped>
.dashboard {
  display: flex;
  background: #2f3e46;
  min-height: 100vh;
}

.content {
  flex: 1;
  padding-top: 100px;
}

.posts-container {
  max-width: 720px;
  margin: 80px auto;
  margin-left: 370px;
}

.post-link {
  text-decoration: none;
  color: inherit;
}

.post-card {
  background: #f5f5f0;
  color: #2f3e46;
  border-radius: 14px;
  margin-bottom: 28px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.post-header {
  padding: 14px 20px;
  border-bottom: 1px solid #2f3e46;
  font-size: 18px;
}

.post-body {
  padding: 24px;
  position: relative;
}

.post-body h5 {
  margin-bottom: 12px;
}

.post-content {
  color: #2f3e46;
}

.post-date {
  position: absolute;
  bottom: 12px;
  right: 16px;
  font-size: 13px;
  color: #2f3e46;
}

.empty-text {
  margin-top: 40px;
  color: #f5f5f0;
}

@media (max-width: 768px) {
  .dashboard {
    display: block;
  }

  .content {
    padding: 90px 16px 16px;
  }
}
</style>
