<template>
  <div class="login-wrapper min-vh-100">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7 col-sm-10">
          <div class="card login-card">
            <h3 class="text-center mb-4">Forgot Password</h3>

            <form @submit.prevent="submit">
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input
                  type="email"
                  v-model="email"
                  class="form-control"
                  placeholder="Enter your registered email"
                  :disabled="loading"
                />
              </div>

              <button
                class="btn login-btn w-100"
                type="submit"
                :disabled="loading"
              >
                {{ loading ? "Sending..." : "Send Reset Link" }}
              </button>

              <p v-if="message" class="text-success text-center mt-3">
                {{ message }}
              </p>

              <p v-if="error" class="text-danger text-center mt-3">
                {{ error }}
              </p>

              <p class="text-center mt-3">
                <router-link to="/login">Back to Login</router-link>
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

const email = ref("");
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
      `${import.meta.env.VITE_API_URL}/forgot-password`,
      { email: email.value }
    );

    message.value = res.data.message;
    email.value = "";
  } catch (err) {
    error.value = err.response?.data?.message || "Something went wrong";
  } finally {
    loading.value = false;
  }
}
</script>

<style src="@/assets/auth.css"></style>
