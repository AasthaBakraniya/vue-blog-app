<template>
  <div class="sidebar" :class="{ show: open }">
    <div class="sidebar-header">
      <button class="close-btn" @click="$emit('close')">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
          <path
            d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
        </svg>
      </button>
    </div>

    <router-link to="/create-post" class="item" @click="$emit('close')">
      Create Post
    </router-link>

    <router-link to="/dashboard" class="item" @click="$emit('close')">
      All Posts
    </router-link>

    <router-link to="/myPosts" class="item" @click="$emit('close')">
      My Posts
    </router-link>
  </div>

  <div v-if="open" class="overlay" @click="$emit('close')"></div>
</template>

<script setup>
defineProps({
  open: Boolean,
});

defineEmits(["close"]);
</script>

<style scoped>
.sidebar {
  width: 250px;
  position: fixed;
  top: 82px;
  bottom: 0;
  left: 0;
  background-color: #f5f5f0;
  border-right: 1px solid #e5e7eb;
  transition: transform 0.3s ease;
  z-index: 1050;
}

.sidebar-header {
  display: none;
  align-items: center;
  justify-content: space-between;
  padding: 25px 20px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;
}

.title {
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #2f3e46;
  position: absolute;
  right: 5%;
}

.item {
  display: block;
  padding: 14px 20px;
  color: #2f3e46;
  text-decoration: none;
  font-size: 18px;
}

.item.router-link-active {
  font-weight: bolder;
}

.item:hover {
  background: #2f3e46;
  color: #f5f5f0;
}

@media (max-width: 768px) {
  .sidebar {
    top: 0;
    transform: translateX(-100%);
  }

  .sidebar.show {
    transform: translateX(0);
  }

  .sidebar-header {
    display: flex;
  }
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}
</style>
