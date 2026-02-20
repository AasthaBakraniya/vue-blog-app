<template>
    <div class="post-card">
        <div class="post-header"></div>
        <div class="post-body"></div>
    </div>
</template>

<script setup>
</script>

<style scoped>
.post-card {
    background: #e0e0e0;
    border-radius: 14px;
    margin-bottom: 28px;
    overflow: hidden;
    animation: pulse 1.5s infinite;
    width: 720px;
}

.post-header {
    background: #cfcfcf;
    border-radius: 4px;
    height: 50px;
    margin-bottom: 12px;
}

.post-body {
    height: 175px;
    width: 70%;
    margin-bottom: 16px;
}

@keyframes pulse {
    0% {
        opacity: 1;
    }

    50% {
        opacity: 0.4;
    }

    100% {
        opacity: 0.8;
    }
}
</style>