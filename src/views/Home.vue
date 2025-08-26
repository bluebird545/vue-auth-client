<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="content-container home">
    <h1>httpOnly based Auth Demo</h1>
    <h2>Try signing up :)</h2>
    <div>
      <RouterLink to="/register" class="link-as-btn">Sign up</RouterLink>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  align-items: center;
  align-content: center;
  justify-content: center;
  h1 {
    font-size: 2.5rem;
    text-align: center;
    font-weight: bold;
    color: #EBE9DA;
    margin-left: 40px;
    margin-right: 40px;
  }
  .link-as-btn {
    border-radius: 19999px;
    margin-top: 1rem;
  }
  @media (min-width: 480px) {
    h1 {
      font-size: 8vw;
    }
  }
}
</style>