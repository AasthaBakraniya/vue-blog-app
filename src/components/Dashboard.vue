<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="dashboard">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="content">
      <div class="posts-container">
        <div class="mb-4">
          <input type="search" class="form-control form-control-lg search" placeholder="Search posts by title..."
            v-model="searchQuery" />
        </div>

        <div class="view-toggle">
          <button class="view-btn" @click="toggleView">
            <span v-if="viewMode === 'list'">
              <svg xmlns="http://www.w3.org/2000/svg" width="25" height="27" fill="currentColor" viewBox="0 0 16 16">
                <path
                  d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z" />
              </svg> </span> <span v-else> <svg xmlns="http://www.w3.org/2000/svg" width="25" height="27"
                fill="currentColor" viewBox="0 0 16 16">
                <path fill-rule="evenodd"
                  d="M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m-3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
              </svg>
            </span>
          </button>
        </div>

        <div v-if="loading" class="loading-wrapper">
          <PostSkeleton v-for="n in 5" :key="n" />
        </div>

        <div v-else class="posts" :class="viewMode">
          <router-link v-for="post in filteredPosts" :key="post.id" :to="`/post/${post.id}`" class="post-link">
            <div class="post-card">
              <div class="post-header">
                <strong>{{ post.user.username }}</strong>
              </div>

              <div class="post-body">
                <h5>{{ post.title }}</h5>
                <div class="post-content ck-content" v-html="truncate(post.content, 180)"></div>
                <span class="post-date">{{ formatDate(post.created_at) }}</span>
              </div>
            </div>
          </router-link>
        </div>
      </div>

      <p v-if="!loading && posts.length === 0" class="empty-text">No posts available.</p>
      <p v-else-if="!loading && filteredPosts.length === 0" class="empty-text">No matching posts found.</p>

      <div class="pagination" v-if="lastPage > 1">
        <button class="btn page-btn" :disabled="currentPage === 1" @click="fetchPosts(currentPage - 1)">
          Previous
        </button>

        <span class="page-info">
          Page {{ currentPage }} of {{ lastPage }}
        </span>

        <button class="btn page-btn" :disabled="currentPage === lastPage" @click="fetchPosts(currentPage + 1)">
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";
import PostSkeleton from "./PostSkeleton.vue";

const viewMode = ref("list");
const sidebarOpen = ref(false);
const posts = ref([]);
const loading = ref(true);
const searchQuery = ref("");
const currentPage = ref(1);
const lastPage = ref(1);

const filteredPosts = computed(() => {
  if (!searchQuery.value.trim()) return posts.value;
  return posts.value.filter(post =>
    post.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const toggleView = () => {
  viewMode.value = viewMode.value === "list" ? "grid" : "list";
};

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

async function fetchPosts(page = 1) {
  loading.value = true;
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts?page=${page}`);
    posts.value = res.data.data || res.data;
    currentPage.value = res.data.current_page;
    lastPage.value = res.data.last_page;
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

.search {
  background-color: #f5f5f0;
  color: #2f3e46;
}

.content {
  flex: 1;
  padding-top: 100px;
}

.posts-container {
  max-width: 720px;
  margin-left: 400px;
}

.view-toggle {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
}

.view-btn {
  background: #2f3e46;
  color: #f5f5f0;
  border: none;
  padding: 8px;
  border-radius: 8px;
}

.posts.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  padding-bottom: 20px;
}

.posts.grid .post-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.post-card {
  background: #f5f5f0;
  border-radius: 14px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, .08);
  overflow: hidden;
  margin-bottom: 10px;
}

.post-header {
  padding: 14px 20px;
  border-bottom: 1px solid #2f3e46;
}

.post-body {
  padding: 20px;
  flex: 1;
  position: relative;
}

.post-date {
  display: block;
  text-align: right;
  margin-top: 12px;
  font-size: 13px;
  color: #6c757d;
}

.post-content figure {
  margin: 0;
}

.posts.list .post-content figure.image {
  height: 260px;
}

.posts.grid .post-content figure.image {
  height: 180px;
}

.posts.grid .post-body {
  display: flex;
  flex-direction: column;
}

.posts.grid .post-content {
  flex: 1;
}

.post-content figure.image {
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: #ddd;
  margin-bottom: 12px;
}

.post-content figure.image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ck-content {
  font-size: 15px;
  line-height: 1.6;
}

.ck-content p {
  margin-bottom: 12px;
}

.ck-content figure {
  margin: 0 0 12px;
}

.ck-content img {
  max-width: 100%;
  height: auto;
  display: block;
}

.loading-wrapper {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.empty-text {
  text-align: center;
  color: #f5f5f0;
  margin-top: 40px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  margin-top: 30px;
  margin-left: 200px;
  margin-bottom: 10px;
}

.page-info {
  color: #f5f5f0;
  font-weight: 500;
}

.page-btn {
  background-color: #f5f5f0;
  color: #2f3e46;
  border-radius: 10px;
  padding: 10px;
  font-weight: 500;
  border: none;
  transition: all 0.3s ease;
  font-size: 19px;
}
</style>