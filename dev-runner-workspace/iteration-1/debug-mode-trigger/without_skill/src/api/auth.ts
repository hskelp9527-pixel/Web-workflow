import request from '@/utils/request'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  user: {
    id: string
    username: string
    name: string
  }
}

export const login = (data: LoginParams): Promise<LoginResponse> => {
  return request({
    url: '/api/auth/login',
    method: 'POST',
    data
  })
}
