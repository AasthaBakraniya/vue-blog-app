<template>
  <Navbar />

  <div class="delete-wrapper">
    <div class="delete-card">
      <h2>Delete Post</h2>
      <p>Are you sure you want to delete this post?</p>

      <div class="actions">
        <button class="btn btn-delete" @click="deletePost">Delete</button>
        <router-link to="/my-blogs" class="btn btn-cancel">
          Cancel
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { useRoute, useRouter } from "vue-router";
import Navbar from "./Navbar.vue";

const route = useRoute();
const router = useRouter();

async function deletePost() {
  const user = JSON.parse(localStorage.getItem("user"));

  axios.delete(`/delete/${id}`, {
    data: { user_id },
  });

  router.push("/my-blogs");
}
</script>

<style scoped>
.delete-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80vh;
}

.delete-card {
  background: #fff;
  padding: 30px;
  border-radius: 14px;
  text-align: center;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.btn-delete {
  background: #f2dede;
}

.btn-cancel {
  background: #eee;
}
</style>
