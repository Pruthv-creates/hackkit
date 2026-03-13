// Auth template for Clerk or Supabase Auth
// You can export common auth helpers here

export const authConfig = {
  providers: ['google', 'github'],
  callbacks: {
    signIn: async (user: any) => {
      console.log('User signing in:', user);
      return true;
    },
  },
};

export const getSession = async () => {
  // Mock session getter
  return {
    user: {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    },
  };
};

export const logout = async () => {
  console.log('Logging out...');
};
