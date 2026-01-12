<template>
  <div class="login-wrapper min-vh-100">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7 col-sm-10">
          <div class="card login-card">
            <h3 class="text-center mb-4">Login</h3>

            <form @submit.prevent="handleSubmit" novalidate class="mt-5">
              <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input
                  id="email"
                  type="email"
                  :class="['form-control', errors.email && 'is-invalid']"
                  v-model="form.email"
                  placeholder="Enter Your Email"
                />
                <small
                  v-if="errors.email"
                  class="text-danger text-center d-block mt-2"
                >
                  {{ errors.email }}
                </small>
              </div>

              <div class="mb-3 position-relative">
                <label for="password" class="form-label">Password</label>
                <input
                  :type="showPassword ? 'text' : 'password'"
                  id="password"
                  :class="['form-control', errors.password && 'is-invalid']"
                  v-model="form.password"
                  placeholder="Enter Your Password"
                />

                <span
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                >
                  <template v-if="showPassword">
                    <i class="bi bi-eye-fill"></i>
                  </template>
                  <template v-else>
                    <i class="bi bi-eye-slash-fill"></i>
                  </template>
                </span>

                <router-link to="/forgot-password" class="forgot-password-link">
                  Forgot Password?  
                </router-link>

                <small
                  v-if="errors.password"
                  class="text-danger text-center d-block mt-2"
                >
                  {{ errors.password }}
                </small>
              </div>

              <button type="submit" class="btn login-btn w-100 mt-3">
                Login
              </button>

              <p class="mt-3 text-center">
                Do not have an account?
                <router-link to="/signup">SignUp</router-link>
              </p>

              <p v-if="error" class="text-danger text-center mt-3">
                {{ error }}
              </p>

              <p v-if="success" class="text-success text-center mt-3">
                Login Successful
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();

const form = reactive({
  email: "",
  password: "",
});

const errors = reactive({
  email: "",
  password: "",
});

const error = ref("");
const success = ref(false);
const showPassword = ref(false);

function handleSubmit() {
  error.value = "";
  success.value = false;

  Object.keys(errors).forEach((key) => {
    errors[key] = "";
  });

  let hasError = false;

  if (!form.email.trim()) {
    errors.email = "Email is required";
    hasError = true;
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = "Enter a valid email";
    hasError = true;
  }

  if (!form.password) {
    errors.password = "Password is required";
    hasError = true;
  } else if (form.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
    hasError = true;
  }

  if (hasError) {
    error.value = "Login error. Please fix the errors below.";
    return;
  }

  axios
    .post(`${import.meta.env.VITE_API_URL}/login`, {
      email: form.email,
      password: form.password,
    })
    .then((response) => {
      success.value = true;

      form.email = "";
      form.password = "";

      setTimeout(() => {
        router.push("/");
      }, 1000);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    })

    .catch((err) => {
      if (err.response && err.response.data.message) {
        error.value = err.response.data.message;
      } else {
        error.value = "Something went wrong. Please try again.";
      }
    });
}
</script>

<style src="@/assets/auth.css"></style>
