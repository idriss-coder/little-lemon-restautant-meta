import { loginUseCase } from "../application/login.usecase";
import type { AuthRepository, LoginCredentials, User } from "../domain/user.entity";

const mockUser: User = {
  id: "1",
  email: "test@example.com",
  name: "Test User",
};

const mockRepository: AuthRepository = {
  login: jest.fn().mockResolvedValue(mockUser),
  logout: jest.fn().mockResolvedValue(undefined),
  getCurrentUser: jest.fn().mockReturnValue(null),
};

describe("loginUseCase", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("devrait authentifier un utilisateur avec des credentials valides", async () => {
    const credentials: LoginCredentials = {
      email: "test@example.com",
      password: "password123",
    };

    const result = await loginUseCase(mockRepository, credentials);

    expect(result).toEqual(mockUser);
    expect(mockRepository.login).toHaveBeenCalledWith(credentials);
  });

  it("devrait rejeter si l'email est vide", async () => {
    const credentials: LoginCredentials = {
      email: "",
      password: "password123",
    };

    await expect(loginUseCase(mockRepository, credentials)).rejects.toThrow(
      "Email et mot de passe requis"
    );
    expect(mockRepository.login).not.toHaveBeenCalled();
  });

  it("devrait rejeter si le mot de passe est vide", async () => {
    const credentials: LoginCredentials = {
      email: "test@example.com",
      password: "",
    };

    await expect(loginUseCase(mockRepository, credentials)).rejects.toThrow(
      "Email et mot de passe requis"
    );
    expect(mockRepository.login).not.toHaveBeenCalled();
  });

  it("devrait rejeter si le format de l'email est invalide", async () => {
    const credentials: LoginCredentials = {
      email: "invalid-email",
      password: "password123",
    };

    await expect(loginUseCase(mockRepository, credentials)).rejects.toThrow(
      "Format d'email invalide"
    );
    expect(mockRepository.login).not.toHaveBeenCalled();
  });

  it("devrait propager l'erreur si le repository échoue", async () => {
    const mockErrorRepo: AuthRepository = {
      ...mockRepository,
      login: jest.fn().mockRejectedValue(new Error("Credentials invalides")),
    };

    const credentials: LoginCredentials = {
      email: "test@example.com",
      password: "wrong-password",
    };

    await expect(loginUseCase(mockErrorRepo, credentials)).rejects.toThrow(
      "Credentials invalides"
    );
  });
});

