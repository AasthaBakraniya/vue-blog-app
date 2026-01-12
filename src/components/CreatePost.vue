<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="create-wrapper">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="create-card">
      <h2 class="text-center create-title">Create Post</h2>

      <form @submit.prevent="submitPost">
        <div class="mb-3">
          <label class="form-label">Title</label>
          <input
            type="text"
            class="form-control"
            v-model="form.title"
            placeholder="Enter the title of your post"
          />
          <p v-if="errors.title" class="text-danger small">
            {{ errors.title }}
          </p>
        </div>

        <div class="mb-4">
          <label class="form-label">Content</label>
          <textarea id="content"></textarea>
          <p v-if="errors.content" class="text-danger small">
            {{ errors.content }}
          </p>
        </div>

        <button class="btn btn-create w-100">Create Post</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";
const router = useRouter();

const form = ref({
  title: "",
  content: "",
  user_id: null,
});

const errors = ref({});
let editor = null;

onMounted(() => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    form.value.user_id = user.id;
  }

  ClassicEditor.create(document.querySelector("#content"), {
    toolbar: [
      "heading",
      "|",
      "fontColor",
      "|",
      "bold",
      "italic",
      "underline",
      "|",
      "link",
      "imageUpload",
      "|",
      "bulletedList",
      "numberedList",
      "|",
      "insertTable",
      "|",
      "undo",
      "redo",
    ],
    ckfinder: {
      uploadUrl: `${import.meta.env.VITE_API_URL}/upload`,
    },
  })
    .then((ed) => {
      editor = ed;
    })
    .catch((error) => {
      console.error(error);
    });
});


async function submitPost() {
  errors.value = {};
  form.value.content = editor.getData();

  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/create-post`, form.value);

    form.value.title = "";
    editor.setData("");
    router.push("/dashboard");
  } catch (err) {
    if (err.response?.data?.errors) {
      errors.value = err.response.data.errors;
    }
  }
}
</script>

<style scoped>
.create-wrapper {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 60px;
  background-color: #2f3e46;
}

.create-card {
  width: 100%;
  max-width: 600px;
  background: #f5f5f0;
  color: #2f3e46;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  margin-left: 200px;
}

.create-title {
  margin-bottom: 25px;
}

.btn-create {
  background: #2f3e46;
  color: #fff;
}

.btn-create:hover {
  background: #1f2a30;
}
</style>
