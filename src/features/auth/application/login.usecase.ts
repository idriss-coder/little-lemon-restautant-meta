import type { AuthRepository, LoginCredentials, User } from "../domain/user.entity";

export async function loginUseCase(
  repository: AuthRepository,
  credentials: LoginCredentials
): Promise<User> {
  if (!credentials.email || !credentials.password) {
    throw new Error("Email et mot de passe requis");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(credentials.email)) {
    throw new Error("Format d'email invalide");
  }

  return repository.login(credentials);
}

