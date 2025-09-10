// Demo users for testing
export const DEMO_USERS = [
  {
    id: "1",
    email: "admin@bavasneaks.com",
    password: "admin123",
    name: "Admin User",
    role: "admin" as const,
    avatar: "/admin-avatar.png",
  },
  {
    id: "2",
    email: "user@bavasneaks.com",
    password: "user123",
    name: "John Designer",
    role: "user" as const,
    avatar: "/diverse-user-avatars.png",
  },
]

export type User = (typeof DEMO_USERS)[0]
export type UserRole = "admin" | "user"

// Auth utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password: string): boolean => {
  return password.length >= 6
}

export const authenticateUser = (email: string, password: string): User | null => {
  const user = DEMO_USERS.find((u) => u.email === email && u.password === password)
  return user || null
}

export const registerUser = (email: string, password: string, name: string): User => {
  const newUser: User = {
    id: Date.now().toString(),
    email,
    password,
    name,
    role: "user",
    avatar: "/abstract-user-avatar.png",
  }
  return newUser
}
