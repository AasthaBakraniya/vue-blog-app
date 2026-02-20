<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="edit-wrapper">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div v-if="pageLoading" class="loading-wrapper">
      <PostSkeleton />
    </div>

    <div v-else class="edit-card">
      <h2 class="text-center edit-title">Edit Post</h2>

      <form @submit.prevent="updatePost" novalidate>
        <div class="mb-4">
          <label class="form-label fw-semibold">Title</label>
          <input type="text" class="form-control form-control-lg" v-model="form.title" placeholder="Enter post title" />
          <small v-if="errors.title" class="text-danger">
            {{ errors.title }}
          </small>
        </div>

        <div class="mb-4">
          <label class="form-label fw-semibold">Content</label>

          <ckeditor :editor="editor" v-model="form.content" :config="editorConfig" @ready="onEditorReady" />

          <small v-if="errors.content" class="text-danger">
            {{ errors.content }}
          </small>
          <small v-if="uploadError" class="text-danger d-block mt-2">
            {{ uploadError }}
          </small>
        </div>

        <button class="btn btn-update w-100" type="submit" :disabled="loading || imgUpload">
          {{ loading ? "Updating post..." : "Update Post" }}
        </button>
      </form>
    </div>
  </div>
</template>


<script setup>
import { ref, reactive, onMounted } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";

import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import PostSkeleton from "./PostSkeleton.vue";

const route = useRoute();
const router = useRouter();

const sidebarOpen = ref(false);
const toggleSidebar = () => (sidebarOpen.value = !sidebarOpen.value);

const pageLoading = ref(true);

const editor = ClassicEditor;

const form = reactive({
  title: "",
  content: "",
  user_id: null,
});

const errors = reactive({});
const uploadError = ref("");
const loading = ref(false);
const imgUpload = ref(false);

onMounted(async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    router.push("/login");
    return;
  }

  form.user_id = user.id;

  try {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/post/${route.params.id}`
    );
    form.title = res.data.title;
    form.content = res.data.content;
  } catch (err) {
    console.error(err);
  } finally {
    pageLoading.value = false;
  }
});

const onEditorReady = (editor) => {
  const fileRepository = editor.plugins.get("FileRepository");
  fileRepository.createUploadAdapter = (loader) => {
    return new MyUploadAdapter(loader);
  };
};

const updatePost = async () => {
  loading.value = true;
  Object.keys(errors).forEach((k) => (errors[k] = null));

  try {
    await axios.put(`${import.meta.env.VITE_API_URL}/update/${route.params.id}`, {
      title: form.title,
      content: form.content,
      user_id: form.user_id,
    });
    router.push("/myPosts");
  } catch (err) {
    if (err.response?.data?.errors) {
      Object.assign(errors, err.response.data.errors);
    } else {
      console.error(err);
    }
  } finally {
    loading.value = false;
  }
};

class MyUploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then((file) => {
      uploadError.value = "";

      if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp)$/)) {
        const error = new Error("Invalid file type");
        uploadError.value = "Invalid image type (JPEG, PNG, GIF, WebP only)";
        return Promise.reject(error);
      }

      return this._tryServerUpload(file).catch((err) => {
        console.log("Server upload failed, using base64 fallback:", err);
        return this._convertToBase64(file);
      });
    });
  }

  async _tryServerUpload(file) {
    imgUpload.value = true;
    const formData = new FormData();
    formData.append("file", file);

    const token = localStorage.getItem("token");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/upload-image`,
        formData,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const imageUrl = response.data?.url;
      if (!imageUrl) throw new Error("Invalid server response");

      imgUpload.value = false;
      return { default: imageUrl };
    } catch (err) {
      imgUpload.value = false;
      throw err;
    }
  }

  _convertToBase64(file) {
    uploadError.value = "Using base64 encoding";

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result;
        if (!base64String) {
          uploadError.value = "Failed to process image";
          reject(new Error("Invalid base64 string"));
          return;
        }
        uploadError.value = "";
        resolve({ default: base64String });
      };
      reader.onerror = () => {
        uploadError.value = "Failed to process image";
        reject(new Error("FileReader error"));
      };
      reader.readAsDataURL(file);
    });
  }

  abort() { }
}

const editorConfig = {
  toolbar: [
    "heading",
    "|",
    "bold",
    "italic",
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
  image: {
    toolbar: ["imageTextAlternative", "imageStyle:full", "imageStyle:side"],
    upload: {
      types: ["jpeg", "jpg", "png", "gif", "webp"],
    },
    styles: ["full", "side"],
  },
};
</script>

<style scoped>
.edit-wrapper {
  min-height: 100vh;
  padding-top: 100px;
  background-color: #2f3e46;
  display: flex;
  justify-content: center;
  align-items: center;
}

.edit-card {
  width: 100%;
  max-width: 720px;
  background: #f5f5f0;
  color: #2f3e46;
  padding: 35px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  margin-left: 200px;
}

.edit-title {
  margin-bottom: 30px;
  font-weight: 700;
}

.form-control {
  border-radius: 8px;
}

.btn-update {
  background-color: #2f3e46;
  color: #fff;
  border-radius: 10px;
  padding: 12px;
  font-size: 18px;
  border: none;
}

.btn-update:hover {
  background-color: #2f3e46;
}

.btn-update:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
}

.loading-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  margin-top: 10px;
  margin-left: 250px;
}
</style>