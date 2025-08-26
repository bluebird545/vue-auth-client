import './assets/main.scss'
import { createApp, markRaw } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia, type PiniaPluginContext } from 'pinia'
import Vue3Toastify, { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import { useToasts } from './composables/ToastNotifications'

const pinia = createPinia();
const app = createApp(App);

function lifeCycleHooksPlugin({ store }: PiniaPluginContext) {
  const { success, error } = useToasts();

  store.$onAction(({ name, args, after, onError }) => {
    // a shared variable for this specific action call
    const startTime = Date.now()
    // this will trigger before an action on `store` is executed
    console.log(`Start "${name}" with params [${args.join(', ')}].`)

    // this will trigger if the action succeeds and after it has fully run.
    // it waits for any returned promised
    after((result) => {
      console.log(
        `Finished "${name}" after ${
          Date.now() - startTime
        }ms.\nResult: ${result}.`
      )

      // if (name === 'register') {
        // success({ id: `${name}-${Date.now() - startTime}`, message: "Registration successful! Please login!" });
      // }
    })

    // this will trigger if the action throws or returns a promise that rejects
    onError((errorMsg) => {
      console.warn(
        `Failed "${name}" after ${Date.now() - startTime}ms.\nError: ${error}.`
      );

      error({ id: `${name}-${Date.now() - startTime}`, message: errorMsg });
    })
  })
}

pinia
  .use(({ store }) => {
    store.$router = markRaw(router)
  })
  .use(lifeCycleHooksPlugin);

app
  .use(pinia)
  .use(router)
  .use(Vue3Toastify, {
    autoClose: 5000,
    transition: toast.TRANSITIONS.SLIDE,
    position: toast.POSITION.TOP_CENTER,
  });

app.mount('#app');
