<script setup lang="ts">
  import { useAuthStore } from '@/stores/auth';
  import { toTypedSchema } from '@vee-validate/zod';
  import { useForm } from 'vee-validate';
  import * as zod from 'zod';

  const validationSchema = toTypedSchema(
    zod.object({
      username: zod
        .string({ required_error: 'Username is required' })
        .min(1, { message: 'Username is required'}),
      email: zod
        .string({ required_error: 'Email is required' })
        .toLowerCase()
        .email({ message: 'Invalid email address' }),
      password: zod
        .string({ required_error: 'Password is required' })
        .toLowerCase()
        .min(6, { message: 'Password must contain at least 6 characters' })
    })
  );

  const { meta, defineField, handleSubmit, errors } = useForm({
    validationSchema
  });
  
  const [username, usernameAttrs] = defineField('username');
  const [email, emailAttrs] = defineField('email');
  const [password, passwordAttrs] = defineField('password');

  const authStore = useAuthStore();
  
  const onSubmit = handleSubmit(values => {
    authStore.register(values)
  });

</script>

<template>
  <div class="content-container">
    <div class="form-container">
      <div>
        <h2>Sign up</h2>
      </div>

      <form novalidate @submit.prevent="onSubmit" id="register-form">
        <div class="form-group float-label">
          <input 
            type="text"
            v-model="username"
            v-bind="usernameAttrs"
            name="username"
            placeholder=""
            required
          />
          <label for="username">Username</label>
          <span class="form-errors"><small>{{ errors.username }}</small></span>
        </div>
  
        <div class="form-group float-label">
          <input
            type="email"
            v-model="email"
            v-bind="emailAttrs"
            name="email"
            placeholder=""
            required
          />
          <label for="email">Email</label>
          <span class="form-errors">
            <small>{{ errors.email }}</small>
          </span>
        </div>
  
        <div class="form-group float-label">
          <input
            type="password"
            v-model="password"
            v-bind="passwordAttrs"
            name="password"
            placeholder=""
            required
          />
          <label for="password">Password</label>
          <span class="form-errors">
            <small>{{ errors.password }}</small>
          </span>
        </div>
  
        <button
          type="submit" 
          class="submit-form-btn"
          :disabled="!meta.touched || !meta.valid || Object.values(errors).length > 0"
        >
          Sign up
        </button>
      </form>

      <div>
        <RouterLink to="/login" class="nav-menu__link"><small>Already have an account? <b>Sign in</b></small></RouterLink>
      </div>
    </div>
  </div>
</template>