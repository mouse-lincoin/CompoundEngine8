import axios from 'axios'
import type { AxiosError } from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const message = getErrorMessage(error)
    return Promise.reject(new Error(message))
  }
)

function getErrorMessage(error: AxiosError): string {
  if (error.response?.data && typeof error.response.data === 'object') {
    const data = error.response.data as { message?: string; error?: string }
    if (data.message) return data.message
    if (data.error) return data.error
  }
  if (error.response?.status === 401) return '请先登录'
  if (error.response?.status === 403) return '没有权限'
  if (error.response?.status === 404) return '请求的资源不存在'
  if (error.response?.status >= 500) return '服务器错误，请稍后重试'
  return error.message || '请求失败，请稍后重试'
}

export default client
