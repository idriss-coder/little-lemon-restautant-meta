"use client";

import { useState, useEffect, useCallback } from "react";
import type { User, LoginCredentials } from "../../domain/user.entity";
import { mockAuthAdapter } from "../../infrastructure/mockAuth.adapter";
import { loginUseCase } from "../../application/login.usecase";
import { logoutUseCase } from "../../application/logout.usecase";

interface UseAuthReturn {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const currentUser = mockAuthAdapter.getCurrentUser();
    setUser(currentUser);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      const loggedInUser = await loginUseCase(mockAuthAdapter, credentials);
      setUser(loggedInUser);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Une erreur est survenue";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      await logoutUseCase(mockAuthAdapter);
      setUser(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Une erreur est survenue";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user,
    isLoading,
    error,
    login,
    logout,
    clearError,
  };
}

