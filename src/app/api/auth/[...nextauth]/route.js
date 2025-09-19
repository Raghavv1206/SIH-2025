import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";

import connectDb from "../../../../../db/connectDb";
import User from "../../../../../models/User";

export const authOptions = {
  providers: [
    // ✅ Credentials Provider
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        type: { label: "Type", type: "text" }, // tourist | artisan | government
        mode: { label: "Mode", type: "text" }, // login | signup
      },
      async authorize(credentials) {
        await connectDb();
        const { email, password, username, mode, type } = credentials;

        if (!email || !password) {
          throw new Error("Email and password are required");
        }

        // --- LOGIN FLOW ---
        if (mode === "login") {
          const user = await User.findOne({ email, type });
          if (!user) {
            throw new Error(
              "No account found for this role. Please sign up first."
            );
          }

          if (user.provider === "google") {
            throw new Error(
              "This account was created with Google. Please use Google login."
            );
          }

          const isValid = await bcrypt.compare(password, user.password);
          if (!isValid) throw new Error("Invalid password");

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.username,
            type: user.type,
          };
        }

        // --- SIGNUP FLOW ---
        if (mode === "signup") {
          if (!username) throw new Error("Username is required for signup");

          const existingSameType = await User.findOne({ email, type });
          if (existingSameType) {
            throw new Error(
              `This email is already registered as ${existingSameType.type}. Please login with that role.`
            );
          }

          const existingAnyType = await User.findOne({ email });

          let finalUsername = username;
          if (existingAnyType) {
            finalUsername = existingAnyType.username;
          }

          const allowedTypes = ["tourist", "artisan", "government"];
          const userType = allowedTypes.includes(type) ? type : "tourist";

          const newUser = await User.create({
            email,
            username: finalUsername,
            password, // hashed by pre-save hook
            type: userType,
            provider: "local",
          });

          return {
            id: newUser._id.toString(),
            email: newUser.email,
            name: newUser.username,
            type: newUser.type,
          };
        }

        throw new Error("Invalid authentication mode");
      },
    }),

    // ✅ Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      await connectDb();

      if (account.provider === "google") {
        // 🔹 Capture role from state/params
        const chosenType =
          account?.state?.type ||
          account?.params?.type ||
          "tourist"; // fallback

        // 🔹 Look for user with same email AND type
        let dbUser = await User.findOne({ email: user.email, type: chosenType });

        if (!dbUser) {
          // New record for this role
          dbUser = await User.create({
            email: user.email,
            username: user.email.split("@")[0],
            provider: "google",
            type: chosenType,
          });
        }

        // Attach role + id to user for downstream
        user.type = dbUser.type;
        user.id = dbUser._id.toString();
      }

      return true;
    },

    async jwt({ token, user }) {
      // Persist role & id in token
      if (user?.type) {
        token.type = user.type;
      }
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      await connectDb();

      // Fetch by email + type (not just email!)
      const dbUser = await User.findOne({
        email: session.user.email,
        type: token?.type || "tourist",
      });

      if (dbUser) {
        session.user.id = dbUser._id.toString();
        session.user.name = dbUser.username;
        session.user.type = dbUser.type;
      } else {
        session.user.type = token?.type || "tourist";
        session.user.id = token?.id || null;
      }

      return session;
    },

    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (url === baseUrl) {
        return `${baseUrl}/dashboard`;
      }
      return url;
    },
  },

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },

  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
