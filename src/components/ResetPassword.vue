<template>
  <div class="login-wrapper min-vh-100">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7 col-sm-10">
          <div class="card login-card">
            <h3 class="text-center mb-4">Reset Password</h3>

            <form @submit.prevent="submit">
              <div class="mb-3">
                <label class="form-label">New Password</label>
                <input
                  type="password"
                  v-model="password"
                  class="form-control"
                  placeholder="Enter new password"
                  :disabled="loading"
                />
              </div>

              <div class="mb-3">
                <label class="form-label">Confirm Password</label>
                <input
                  type="password"
                  v-model="password_confirmation"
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
                {{ loading ? "Resetting..." : "Reset Password" }}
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
import { useRoute, useRouter } from "vue-router";
import axios from "axios";

const route = useRoute();
const router = useRouter();

const password = ref("");
const password_confirmation = ref("");
const message = ref("");
const error = ref("");
const loading = ref(false);

async function submit() {
  if (loading.value) return;

  loading.value = true;
  message.value = "";
  error.value = "";

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/reset-password`,
      {
        email: route.query.email,
        token: route.query.token,
        password: password.value,
        password_confirmation: password_confirmation.value,
      }
    );

    message.value = res.data.message;

    setTimeout(() => {
      router.push("/login");
    }, 1500);
  } catch (err) {
    error.value = err.response?.data?.message || "Invalid or expired link";
  } finally {
    loading.value = false;
  }
}
</script>

<style src="@/assets/auth.css"></style>
