import type {
  AuthRepository,
  LoginCredentials,
  User,
} from "../domain/user.entity";

const MOCK_USERS: Array<User & { password: string }> = [
  {
    id: "1",
    email: "demo@littlelemon.com",
    name: "Client Demo",
    password: "demo123",
  },
  {
    id: "2",
    email: "mario@littlelemon.com",
    name: "Mario",
    password: "mario123",
  },
  {
    id: "3",
    email: "adrian@littlelemon.com",
    name: "Adrian",
    password: "adrian123",
  },
];

const AUTH_STORAGE_KEY = "little_lemon_auth_user";

export class MockAuthAdapter implements AuthRepository {
  async login(credentials: LoginCredentials): Promise<User> {
    await this.simulateNetworkDelay();

    const user = MOCK_USERS.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      throw new Error("Email ou mot de passe incorrect");
    }

    const { password: _, ...userWithoutPassword } = user;

    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userWithoutPassword));
    }

    return userWithoutPassword;
  }

  async logout(): Promise<void> {
    await this.simulateNetworkDelay();

    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }

  getCurrentUser(): User | null {
    if (typeof window === "undefined") {
      return null;
    }

    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored) as User;
    } catch {
      return null;
    }
  }

  private simulateNetworkDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }
}

export const mockAuthAdapter = new MockAuthAdapter();

