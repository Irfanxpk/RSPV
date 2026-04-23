const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const authService = {
  login: async (credentials: any) => {
    await delay(1000) // Simulate network delay
    if (credentials.email === "admin@demo.com" && credentials.password === "password") {
      return {
        token: "mock-jwt-token-for-demo",
        user: {
          id: "u123",
          name: "Demo Admin",
          email: "admin@demo.com",
        }
      }
    }
    throw new Error("Invalid email or password. Use admin@demo.com / password")
  },
  signup: async (data: any) => {
    await delay(1000)
    return {
      token: "mock-jwt-token-for-demo",
      user: {
        id: "u124",
        name: data.name || "New User",
        email: data.email,
      }
    }
  }
}
