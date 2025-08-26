<script setup lang="ts">
  import { useAuthStore } from '@/stores/auth';
  import { storeToRefs } from 'pinia';

  const authStore = useAuthStore();
  const { logout } = authStore;
  const { user } = storeToRefs(authStore);
</script>

<template>
  <header>
    <div>
      <nav>
        <RouterLink to="/" class="nav-logo">Auth</RouterLink>

        <ul class="nav-menu">
          <li v-if="!user">
            <RouterLink to="/login" class="nav-menu__link">Log in</RouterLink>
          </li>

          <li v-if="!user">
            <RouterLink to="/register" class="nav-menu__link">Sign up</RouterLink>
          </li>


          <li v-if="user">
            <RouterLink to="/profile" class="nav-menu__link">Profile</RouterLink>
          </li>

          <li v-if="user">
            <button v-on:click="logout" class="btn-as-link nav-menu__link">Logout</button>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
  header {
    position: absolute;
    z-index: 9999;
    width: 100%;
    height: 4rem;
    background-color: #EBE9DA;
    > div {

    }

    nav {
      margin: 0 2.5rem 0;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .nav-logo {
        font-size: 42px;
      }

      .nav-menu {
        list-style-type: none;  
        li {
          display: inline-block;
        }

        &__link {
          display: inline;
          font-size: 18px;
          margin-left: 10px;
          
          &.router-link-active,
          &.router-link-exact-active {
            color: #2c76b3;
          }
        }
      }
    }
  }
</style>