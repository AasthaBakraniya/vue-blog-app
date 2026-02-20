<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="delete-wrapper">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="delete-card">
      <h2 class="delete-title">Delete Post</h2>
      <p class="delete-text">
        Are you sure you want to permanently delete this post?
      </p>

      <div class="actions">
        <button class="btn btn-delete" @click="deletePost" :disabled="deleting">
          {{ deleting ? "Deleting..." : "Yes, Delete" }}
        </button>

        <router-link to="/myPosts" class="btn btn-cancel" :class="{ disabled: deleting }"
          @click.prevent="deleting && null">
          Cancel
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";

const route = useRoute();
const router = useRouter();

const sidebarOpen = ref(false);
const toggleSidebar = () => (sidebarOpen.value = !sidebarOpen.value);

const deleting = ref(false);

const postId = route.params.id;
const user = JSON.parse(localStorage.getItem("user"));
const userId = user?.id;

async function deletePost() {
  if (deleting.value) return;

  deleting.value = true;

  try {
    await axios.delete(
      `${import.meta.env.VITE_API_URL}/delete/${postId}`,
      { data: { user_id: userId } }
    );

    router.push("/myPosts");
  } catch {
    alert("Failed to delete post");
    deleting.value = false;
  }
}
</script>

<style scoped>
.delete-wrapper {
  min-height: 100vh;
  padding-top: 60px;
  background-color: #2f3e46;
  display: flex;
  justify-content: center;
  align-items: center;
}

.delete-card {
  width: 100%;
  max-width: 500px;
  background: #f5f5f0;
  color: #2f3e46;
  padding: 35px;
  border-radius: 14px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
  margin-left: 200px;
  text-align: center;
}

.delete-title {
  margin-bottom: 15px;
}

.delete-text {
  font-size: 16px;
  margin-bottom: 30px;
  color: #555;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.btn {
  padding: 10px 22px;
  border-radius: 8px;
  font-weight: 500;
}

.btn-delete {
  background: #c0392b;
  color: #fff;
  border: none;
}

.btn-delete:hover {
  background: #a93226;
}

.btn-cancel {
  background: #ddd;
  color: #333;
  text-decoration: none;
}

.btn-cancel:hover {
  background: #ccc;
}

.btn:disabled,
.btn.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}

</style>
