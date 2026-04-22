import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Demo Account",
      credentials: {
        username: { label: "Usuario (demo)", type: "text", placeholder: "demo" },
        password: { label: "Contraseña (demo)", type: "password", placeholder: "demo" },
      },
      async authorize(credentials) {
        // Para propósitos de demostración, cualquier login con "demo/demo" funciona.
        if (credentials?.username === "demo" && credentials?.password === "demo") {
          return { id: "1", name: "Usuario Demo", email: "demo@weathervibe.com" };
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
