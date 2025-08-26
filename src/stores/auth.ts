import apiClient from "@/helpers/api";
import { defineStore } from "pinia";

const baseUrl = `/api/auth`;

interface UserInfo {
  username?: string
  email: string
  password?: string
}

interface State {
  count: number
  user: UserInfo | null
  token: string | null
  returnUrl?: string | null
  isRefreshing: boolean
  refreshSubscribers: Array<() => void>
  error: unknown
}

interface UserDataResponse {
  user: any
  accessToken: any
  message?: string
}

export const useAuthStore = defineStore('auth', {
  state: (): State => {
    return {
      count: 0,
      user: null,
      token: null,
      returnUrl: null,
      isRefreshing: false,
      refreshSubscribers: [],
      error: null
    }
  },
  getters: {
    getToken(state: State) {
      return state.token
    },
    getUser: (state: State) => state.user,
  },
  actions: {
    async findUser() {
      try {
        const { data, response } = await apiClient.get<UserDataResponse>(`users/me`)

        if (!response.value?.ok) {
          throw new Error(data.value?.message)
        }

        this.user = data.value?.user;
        this.token = data.value?.accessToken;
      } catch (error) {
        this.$router.push('/login');
      }
    },
    async register(user: UserInfo) {
      const { response, data } = await apiClient.post<{ message: string }>(`auth/register`, undefined, user)

      if (!response.value?.ok) {        
        throw new Error(data.value?.message);
      }
      
      this.$router.push({ name: 'login', query: { registered: 'true' } });
    },
    async login(userInfo: UserInfo) {
      try {
        const { data, response } = await apiClient.post<UserDataResponse>(`auth/signin`, undefined, userInfo);

        if (!response.value?.ok) {
          throw new Error(data.value?.message)
        }

        this.user = data.value?.user;
        this.token = data.value?.accessToken;
        
        this.$router.push(this.returnUrl || '/profile');
      } catch (error: any) {
        this.error = error;
        throw error; // throw error to be caught by onError in pinia middleware
      }
    },
    async logout() {
      try {
        const { response, data } = await apiClient.post<{ message?: string}>(`auth/logout`)

        if (!response.value?.ok) {
          throw new Error(data.value?.message)
        }
        this.$reset()
        this.$router.push('/login')
      } catch (error) {
        this.error = error;
        throw error;
      }
    },
  }
})