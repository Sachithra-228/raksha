import { NextAuthOptions } from "next-auth";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import GoogleProvider from "next-auth/providers/google";
import { MongoClient } from "mongodb";
import connectDB from "./mongodb";
import { User } from "@/models";

const client = new MongoClient(process.env.MONGODB_URI!);
const clientPromise = client.connect();

export const authOptions: NextAuthOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        // Fetch user role from database
        await connectDB();
        const dbUser = await User.findById(user.id).select("role");
        if (dbUser) {
          session.user.id = user.id;
          session.user.role = dbUser.role;
        }
      }
      return session;
    },
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        try {
          await connectDB();
          const existingUser = await User.findOne({ email: user.email });
          
          if (!existingUser) {
            // Create new user with default role
            await User.create({
              name: user.name,
              email: user.email,
              image: user.image,
              role: "customer",
              locale: "en",
            });
          }
        } catch (error) {
          console.error("Error during sign in:", error);
          return false;
        }
      }
      return true;
    },
    async redirect({ url, baseUrl }) {
      // If user is signing in, redirect to their role-specific dashboard
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      // If user is signing in from auth page, redirect to dashboard
      if (url.startsWith(baseUrl)) return `${baseUrl}/dashboard`;
      return baseUrl;
    },
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  session: {
    strategy: "database",
  },
};

// Role-based access control helper
export const hasRole = (userRole: string, requiredRoles: string[]) => {
  return requiredRoles.includes(userRole);
};

export const isAdmin = (userRole: string) => {
  return ["admin", "superadmin"].includes(userRole);
};

export const isProvider = (userRole: string) => {
  return ["provider", "admin", "superadmin"].includes(userRole);
};
