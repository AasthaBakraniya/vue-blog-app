<template>
  <Navbar />

  <div class="edit-wrapper">
    <div class="edit-card">
      <h2>Edit Post</h2>

      <form @submit.prevent="updatePost">
        <input
          class="form-control mb-3"
          v-model="form.title"
          placeholder="Title"
        />

        <textarea id="content"></textarea>

        <button class="btn btn-update w-100 mt-3">
          Update Post
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";
import Navbar from "./Navbar.vue";

const route = useRoute();
const router = useRouter();
const form = ref({ title: "", content: "", user_id: null });
let editor;

onMounted(async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  form.value.user_id = user.id;

  const res = await axios.get(
    `${import.meta.env.VITE_API_URL}/post/${route.params.id}`
  );

  form.value.title = res.data.title;

  editor = await ClassicEditor.create(document.querySelector("#content"));
  editor.setData(res.data.content);
});

async function updatePost() {
  form.value.content = editor.getData();

  await axios.put(
    `${import.meta.env.VITE_API_URL}/update/${route.params.id}`,
    form.value
  );

  router.push("/my-blogs");
}
</script>

<style scoped>
.edit-wrapper {
  padding-top: 100px;
  display: flex;
  justify-content: center;
}

.edit-card {
  background: #f5f5f0;
  padding: 30px;
  width: 500px;
  border-radius: 12px;
}
</style>
