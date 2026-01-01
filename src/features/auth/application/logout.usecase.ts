import type { AuthRepository } from "../domain/user.entity";

export async function logoutUseCase(repository: AuthRepository): Promise<void> {
  return repository.logout();
}

