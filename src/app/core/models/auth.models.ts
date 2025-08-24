export interface UserCredential {
  username: string;
  password: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  token: string | null;
  refreshToken: string | null;
}
