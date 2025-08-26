import type { NavigationGuardNext } from "vue-router";

export default async function requireAuth({next, authStore}: { next: NavigationGuardNext, authStore: any }) {  
  await authStore.findUser();

  return next();
}