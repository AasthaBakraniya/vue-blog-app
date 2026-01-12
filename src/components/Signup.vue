<template>
  <div class="signup-wrapper min-vh-100">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7 col-sm-10">
          <div class="card signup-card">
            <h3 class="text-center mb-4">Create An Account</h3>

            <form @submit.prevent="handleSubmit" novalidate class="mt-5">
              <div class="mb-3">
                <label for="username" class="form-label">Username</label>
                <input
                  type="text"
                  id="username"
                  :class="['form-control', errors.username && 'is-invalid']"
                  v-model="form.username"
                  placeholder="Enter Your Username"
                />
                <small
                  v-if="errors.username"
                  class="text-danger text-center d-block mt-2"
                >
                  {{ errors.username }}
                </small>
              </div>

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
                <small
                  v-if="errors.password"
                  class="text-danger text-center d-block mt-2"
                >
                  {{ errors.password }}
                </small>
              </div>

              <button type="submit" class="btn signup-btn w-100 mt-3">
                Sign Up
              </button>

              <p class="mt-4 text-center">
                Do you already have an account?
                <router-link to="/login">Login</router-link>
              </p>

              <p v-if="formError" class="text-danger mt-3 text-center">
                {{ formError }}
              </p>

              <p v-if="success" class="text-success mt-3 text-center">
                Signup Successful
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
  username: "",
  email: "",
  password: "",
});

const errors = reactive({
  username: "",
  email: "",
  password: "",
});

const formError = ref("");
const success = ref(false);
const showPassword = ref(false);

const passwordRegex = /^[A-Za-z\d@$!%*?&]{8,}$/;

function handleSubmit() {
  formError.value = "";
  success.value = false;

  Object.keys(errors).forEach((key) => (errors[key] = ""));

  let hasError = false;

  if (!form.username.trim()) {
    errors.username = "Username is required";
    hasError = true;
  }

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
  } else if (!passwordRegex.test(form.password)) {
    errors.password = "Password must be at least 8 characters";
    hasError = true;
  }

  if (hasError) {
    formError.value = "Signup error. Please fix the errors below.";
    return;
  }

  axios
    .post(`${import.meta.env.VITE_API_URL}/register`, {
      username: form.username,
      email: form.email,
      password: form.password,
    })
    .then(() => {
      success.value = true;
      Object.assign(form, { username: "", email: "", password: "" });
      setTimeout(() => router.push("/"), 1000);
    })
    .catch((error) => {
      if (error.response && error.response.data.errors) {
        const backendErrors = error.response.data.errors;
        if (backendErrors.username) errors.username = backendErrors.username[0];
        if (backendErrors.email) errors.email = backendErrors.email[0];
        if (backendErrors.password) errors.password = backendErrors.password[0];
      } else {
        formError.value = "Something went wrong. Please try again.";
      }
    });
}
</script>

<style src="@/assets/auth.css"></style>
