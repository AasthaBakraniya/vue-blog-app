<template>
  <nav class="navbar navbar-expand-lg fixed-top border-bottom py-3">
    <div class="container container-nav d-flex align-items-center">
      <button class="sidebar-toggle" @click="$emit('toggle-sidebar')">
        <i class="bi bi-list"></i>
      </button>

      <a class="navbar-brand" href="/">workable</a>

      <button class="navbar-toggler" type="button" @click="toggleMenu">
        <svg
          v-if="!menuOpen"
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            fill-rule="evenodd"
            d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
          />
        </svg>

        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"
          />
        </svg>
      </button>

      <div class="collapse navbar-collapse d-lg-flex">
        <ul class="navbar-nav me-auto gap-lg-4">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/about">About</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/contact">Contact</router-link>
          </li>
        </ul>

        <template v-if="isAuth">
          <div class="profile-wrapper" ref="dropdownRef">
            <button class="profile-btn" @click="toggleDropdown">
              <i class="bi bi-person-circle"></i>
            </button>

            <div v-if="dropdownOpen" class="profile-dropdown">
              <div class="profile-name">
                {{ user?.username }}
              </div>

              <div class="dropdown-divider"></div>

              <router-link to="/dashboard" class="dropdown-item">
                My Blogs
              </router-link>

              <router-link to="/update-password" class="dropdown-item">
                Update Profile
              </router-link>

              <button class="dropdown-item logout" @click="logout">
                Logout
              </button>
            </div>
          </div>
        </template>

        <template v-else>
          <router-link class="btn-demo-outline me-2" to="/login"
            >Login</router-link
          >
          <router-link class="btn-demo-primary" to="/signup"
            >Sign Up</router-link
          >
        </template>
      </div>
    </div>
  </nav>

  <div
    class="mobile-overlay"
    :class="{ show: menuOpen }"
    @click="closeMenu"
  ></div>

  <div class="mobile-drawer" :class="{ show: menuOpen }">
    <ul class="drawer-nav">
      <li><router-link to="/" @click="closeMenu">Home</router-link></li>
      <li><router-link to="/about" @click="closeMenu">About</router-link></li>
      <li>
        <router-link to="/contact" @click="closeMenu">Contact</router-link>
      </li>
      <li class="divider"></li>
    </ul>

    <div class="drawer-actions">
      <router-link to="/login" class="btn-demo-outline w-50" @click="closeMenu"
        >Log in</router-link
      >
      <router-link to="/signup" class="btn-demo-primary w-50" @click="closeMenu"
        >Sign Up</router-link
      >
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import { authCheck, authUser, authLogout } from "@/services/auth";
import { useRouter } from "vue-router";

const router = useRouter();

const menuOpen = ref(false);
const isAuth = ref(false);
const user = ref(null);
const dropdownOpen = ref(false);
const dropdownRef = ref(null);

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value;
}

function syncAuth() {
  isAuth.value = authCheck();
  user.value = authUser();
}

function logout() {
  authLogout();
  dropdownOpen.value = false;
  syncAuth();
  router.push("/");
}

function closeMenu() {
  menuOpen.value = false;
}

function handleClickOutside(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    dropdownOpen.value = false;
  }
}

onMounted(() => {
  syncAuth();
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

watch(menuOpen, (val) => {
  document.body.classList.toggle("menu-open", val);
});
</script>

<style src="@/assets/app.css"></style>
