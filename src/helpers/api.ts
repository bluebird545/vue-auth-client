import { createFetch, type UseFetchOptions } from "@vueuse/core";

let isRefreshing = false;
const refreshSubscribers: Array<() => void> = [];

const refreshToken = async() => {
  const { data, execute } = apiClient.post<any>('/auth/refresh', {
    immediate: false
  });

  await execute();
  
  return data;
}

const onRefreshed = () => {
  refreshSubscribers.forEach(callback => callback());
  refreshSubscribers.length = 0;
}

const addRefreshSubscriber = (callback: () => void) => {
  refreshSubscribers.push(callback);
}

const networkFetchClient = createFetch({
  baseUrl: '/api',
  options: {
    updateDataOnError: true,
    async onFetchError(ctx) {
      const { error, data, response, context, execute } = ctx;

      if (response?.status === 401) {

        if (!isRefreshing) {
          isRefreshing = true;

          // attempt refreshing token
          refreshToken().then((data) => {
            if (data.value?.accessToken) {
              isRefreshing = false;
              onRefreshed();
            } else {
              refreshSubscribers.length = 0;

              document.location.href = '/login';
            }
          });
        }

        return new Promise((resolve) => {
          addRefreshSubscriber(() => {
            execute().then((response) => {
              resolve({ data, response });
            })
          })
        });
      }

      return ctx;
    },
  },
  
  fetchOptions: {
    // mode: 'cors'
  }
});

class HttpClient {
  networkClient: typeof networkFetchClient;

  constructor(networkClient: typeof networkFetchClient) {
    this.networkClient = networkClient;
  }

  get<T>(url: string, options?: UseFetchOptions) {
    return this.networkClient(url, {
      ...options,
      beforeFetch({ url, options }) {
        options.headers = {
          ...options.headers,
          'Content-Type': 'application/json'
        }
      },
    }).get().json<T>();
  }

  post<T>(url: string, options: UseFetchOptions = {}, body?: unknown) {
    return this.networkClient(url, {
      ...options,
    }).post(body).json<T>();
  }
}

const apiClient = new HttpClient(networkFetchClient);
export default apiClient;