<script setup lang="ts">
  import { useAuthStore } from '@/stores/auth';
  import { toTypedSchema } from '@vee-validate/zod';
  import { useForm } from 'vee-validate';
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { toast, type ToastOptions } from 'vue3-toastify';
  import { object, string } from 'zod';

  const validationSchema = toTypedSchema(
    object({
      email:
        string({ required_error: 'Email is required' }),
      password: string({ required_error: 'Password is required' })
    })
  );
  
  const { handleSubmit, errors, defineField } = useForm({ validationSchema })

  const [email, emailAttrs] = defineField('email');
  const [password, passwordAttrs] = defineField('password');

  const authStore = useAuthStore();

  const onSubmit = handleSubmit(values => {
    authStore.login(values)
  })

  const route = useRoute();
  const registered = ref();

  onMounted(() => {
    registered.value = route.query.registered;
    if (route.query.registered) notify();
  });

  const notify = () => {
    toast("Registration successful! Please login!", {
      type: toast.TYPE.SUCCESS,
      transition: toast.TRANSITIONS.SLIDE,
      position: toast.POSITION.TOP_CENTER,
    } as ToastOptions)
  }
  
</script>

<template>
  <div class="content-container">
    <div class="form-container">
      <div>
        <span>Welcome!</span>
        <h2>Sign in</h2>
      </div>

      <form @submit.prevent="onSubmit" id="login-form">
        <div class="form-group float-label">
          <input
            type="email"
            v-model="email"
            v-bind="emailAttrs"
            name="email"
            placeholder=""
          />
          <label for="email">Email</label>
          <span class="form-errors"><small>{{ errors.email }}</small></span>
        </div>
  
        <div class="form-group float-label">
          <input type="password" v-model="password" v-bind="passwordAttrs" name="password" placeholder=" " class="">
          <label for="password">Password</label>
          <span class="form-errors"><small>{{ errors.password }}</small></span>
        </div>
  
        <button type="submit" class="submit-form-btn">Sign in</button>
      </form>
  
      <div>
        <RouterLink to="/register" class="nav-menu__link"><small>Don't have an account? <b>Sign up</b></small></RouterLink>
      </div>
    </div>
  </div>
</template>