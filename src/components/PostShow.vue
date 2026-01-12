<template>
  <Navbar />

  <div class="one-post-container">
    <div class="one-post-card">
      <h2 class="one-post-title">{{ post.title }}</h2>

      <div class="one-post-content" v-html="post.content"></div>

      <small class="date">
        {{ formatDate(post.created_at) }}
      </small>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";
import Navbar from "./Navbar.vue";

const route = useRoute();
const post = ref({});

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

onMounted(async () => {
  const res = await axios.get(
    `${import.meta.env.VITE_API_URL}/post/${route.params.id}`
  );
  post.value = res.data;
});
</script>

<style scoped>
.one-post-container {
  display: flex;
  justify-content: center;
  padding-top: 100px;
}

.one-post-card {
  background: #f5f5f0;
  max-width: 720px;
  width: 100%;
  padding: 30px;
  border-radius: 14px;
}

.one-post-title {
  margin-bottom: 20px;
}

.date {
  float: right;
  color: #777;
}
</style>
