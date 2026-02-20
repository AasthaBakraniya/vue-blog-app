<template>
  <Navbar @toggle-sidebar="toggleSidebar" />

  <div class="create-wrapper">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="content-area">
      <div class="create-card">
        <h2 class="text-center create-title">Create Post</h2>

        <form @submit.prevent="submitPost" novalidate>
          <div class="mb-4">
            <label class="form-label fw-semibold">Title</label>
            <input type="text" class="form-control form-control-lg" v-model="form.title"
              placeholder="Enter post title" />
            <small v-if="errors.title" class="text-danger">{{ errors.title }}</small>
          </div>

          <div class="mb-4">
            <label class="form-label fw-semibold">Content</label>
            <ckeditor :editor="editor" v-model="form.content" :config="editorConfig" @ready="onEditorReady" />
            <small v-if="errors.content" class="text-danger">{{ errors.content }}</small>
            <small v-if="uploadError" class="text-danger d-block mt-2">{{ uploadError }}</small>
          </div>

          <button class="create-btn btn-lg w-100" type="submit" :disabled="loading || imgUpload">
            {{ loading ? "Creating post..." : "Create Post" }}
          </button>

        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";


import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const router = useRouter();
const imgUpload = ref(false);
const loading = ref(false);
const sidebarOpen = ref(false);
const toggleSidebar = () => (sidebarOpen.value = !sidebarOpen.value);

const form = reactive({
  title: "",
  content: "",
});

const errors = reactive({});

const uploadError = ref("");

const onEditorReady = (editor) => {
  console.log("Editor is ready, registering upload adapter");

  try {
    const fileRepository = editor.plugins.get("FileRepository");

    if (!fileRepository) {
      console.error("FileRepository plugin not found");
      return;
    }

    fileRepository.createUploadAdapter = (loader) => {
      console.log("Creating upload adapter for image upload");
      return new MyUploadAdapter(loader);
    };

    console.log("Upload adapter registered successfully");
  } catch (error) {
    console.error("Error registering upload adapter:", error);
  }
};

const submitPost = async () => {
  loading.value = true;
  Object.keys(errors).forEach((k) => (errors[k] = null));
  console.log(form.content);
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    await axios.post(`${import.meta.env.VITE_API_URL}/create-post`, {
      title: form.title,
      content: form.content,
      user_id: user.id,
    });

    form.title = "";
    form.content = "";
    router.push("/dashboard");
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

const editor = ClassicEditor;

class MyUploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then((file) => {
      uploadError.value = "";

      if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp)$/)) {
        const error = new Error("Invalid file type. Please upload an image.");
        uploadError.value = "Invalid file type. Please upload an image (JPEG, PNG, GIF, or WebP).";
        return Promise.reject(error);
      }

      return this._tryServerUpload(file).catch((error) => {
        if (error.response?.status >= 400 && error.response?.status < 500) {
          throw error;
        }
        console.log("Server upload failed, using base64 fallback:", error);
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

      if (!imageUrl) {
        console.error("Invalid response format:", response.data);
        throw new Error("Server did not return a valid image URL");
      }

      console.log("Image uploaded successfully:", imageUrl);
      const result = {
        default: imageUrl,
      };

      console.log("Returning upload result:", result);
      imgUpload.value = false;
      return result;
    } catch (error) {
      if (error.response?.status === 422) {
        const validationErrors = error.response.data?.errors;
        if (validationErrors?.file) {
          const errorMsg = Array.isArray(validationErrors.file)
            ? validationErrors.file[0]
            : validationErrors.file;
          uploadError.value = `Upload error: ${errorMsg}`;
          throw new Error(errorMsg);
        }
      }

      if (error.response?.status === 400) {
        const errorMsg = error.response.data?.error || error.response.data?.message || "Upload failed";
        uploadError.value = `Upload error: ${errorMsg}`;
        throw new Error(errorMsg);
      }

      if (error.response?.status >= 400 && error.response?.status < 500) {
        const errorMsg = error.response.data?.error ||
          error.response.data?.message ||
          `Upload failed (${error.response.status})`;
        uploadError.value = `Upload error: ${errorMsg}`;
        throw new Error(errorMsg);
      }
      throw error;
    }
  }

  _convertToBase64(file) {
    uploadError.value = "Using base64 encoding (server upload unavailable)";

    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result;

        if (!base64String || typeof base64String !== "string") {
          const error = new Error("Invalid base64 string generated");
          uploadError.value = "Failed to process image. Please try again.";
          reject(error);
          return;
        }

        console.log("Image converted to base64 successfully, length:", base64String.length);
        console.log("Base64 preview:", base64String.substring(0, 50) + "...");
        uploadError.value = "";

        const result = {
          default: base64String,
        };
        console.log("Returning upload result:", result);
        resolve(result);
      };

      reader.onerror = () => {
        const error = new Error("Failed to read image file");
        uploadError.value = "Failed to process image. Please try again.";
        console.error("FileReader error:", error);
        reject(error);
      };

      reader.onabort = () => {
        const error = new Error("Image reading was aborted");
        uploadError.value = "Image upload was cancelled.";
        console.error("FileReader aborted:", error);
        reject(error);
      };

      reader.readAsDataURL(file);
    });
  }

  abort() {
  }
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
    toolbar: ["imageTextAlternative", "imageStyle:side"],
    upload: {
      types: ["jpeg", "jpg", "png", "gif", "webp"],
    },
    styles: ["full", "side"],
    resizeUnit: "px",
  },
};
</script>

<style scoped>
.create-wrapper {
  min-height: 100vh;
  padding-left: 250px;
  padding-top: 50px;
  background: #2f3e46;
  display: flex;
  justify-content: center;
  align-items: center;
}

.content-area {
  flex: 1;
  padding: 80px 20px 20px;
}

.create-card {
  max-width: 720px;
  margin: auto;
  background: #f5f5f0;
  padding: 35px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.create-title {
  margin-bottom: 30px;
  font-weight: 700;
  color: #2f3e46;
}

.form-label {
  font-size: 18px;
  font-weight: 500;
  color: #2f3e46;
}

.form-control {
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  border: 1px solid #2f3e46 !important;
}

.form-control::placeholder {
  color: #2f3e46;
  font-size: 15px;
}

.form-control:focus {
  border-color: #2f3e46;
  box-shadow: 0 0 0 0.15rem rgba(47, 62, 70, 0.15);
}

.create-btn {
  background-color: #2f3e46;
  color: #f5f5f0;
  border-radius: 10px;
  padding: 10px;
  font-weight: 500;
  border: none;
  transition: all 0.3s ease;
  font-size: 19px;
}

.create-btn:hover {
  background-color: #2f3e46;
  color: #f5f5f0;
  box-shadow: 0 6px 16px rgba(47, 62, 70, 0.4);
  transform: translateY(-2px);
}

.create-btn:disabled {
  background-color: #4e5e66;
  color: #f5f5f0;
}
</style>