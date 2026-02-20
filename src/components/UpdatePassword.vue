<template>
  <Navbar />

  <div class="login-wrapper min-vh-100">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7 col-sm-10">
          <div class="card update-password-card">
            <h3 class="text-center mb-4">Update Password</h3>

            <form @submit.prevent="submit">
              <div class="mb-3">
                <label class="form-label">Current Password</label>
                <input
                  type="password"
                  v-model="current_password"
                  class="form-control"
                  placeholder="Enter current password"
                  :disabled="loading"
                />
              </div>

              <div class="mb-3">
                <label class="form-label">New Password</label>
                <input
                  type="password"
                  v-model="new_password"
                  class="form-control"
                  placeholder="Enter new password"
                  :disabled="loading"
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Confirm New Password</label>
                <input
                  type="password"
                  v-model="new_password_confirmation"
                  class="form-control"
                  placeholder="Confirm new password"
                  :disabled="loading"
                />
              </div>

              <button
                class="btn login-btn w-100"
                type="submit"
                :disabled="loading"
              >
                {{ loading ? "Updating..." : "Update Password" }}
              </button>

              <p v-if="message" class="text-success text-center mt-3">
                {{ message }}
              </p>

              <p v-if="error" class="text-danger text-center mt-3">
                {{ error }}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import Navbar from "./Navbar.vue";

const router = useRouter();

const current_password = ref("");
const new_password = ref("");
const new_password_confirmation = ref("");
const message = ref("");
const error = ref("");
const loading = ref(false);

async function submit() {
  if (loading.value) return;

  loading.value = true;
  message.value = "";
  error.value = "";

  const user = JSON.parse(localStorage.getItem("user"));

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/update-password`,
      {
        user_id: user.id,
        current_password: current_password.value,
        new_password: new_password.value,
        new_password_confirmation: new_password_confirmation.value,
      }
    );

    message.value = res.data.message;

    current_password.value = "";
    new_password.value = "";
    new_password_confirmation.value = "";

    setTimeout(() => {
      router.push("/");
    }, 1000);
  } catch (err) {
    error.value =
      err.response?.data?.message || "Failed to update password";
  } finally {
    loading.value = false;
  }
}
</script>

<style src="@/assets/auth.css"></style>
