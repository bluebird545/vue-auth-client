<script setup lang="ts">
  import { useAuthStore } from '@/stores/auth';
  import { storeToRefs } from 'pinia';

  const authStore = useAuthStore();
  const { user } = storeToRefs(authStore)
</script>

<template>
  <div class="content-container">
    <div class="profile-container">
      <h1>Profile Page</h1>
      <h2>Hello {{ user?.username }}!</h2>
      <p>You're successfully logged in!</p>
    </div>
  </div>
</template>