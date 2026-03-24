import { tokenCache } from "@/lib/auth";
import { ClerkLoaded, ClerkProvider as ClerkProviderBase } from "@clerk/expo";

const clerkPublishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!clerkPublishableKey) {
  throw new Error(
    "Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in environment variables",
  );
}

interface ClerkProviderProps {
  children: React.ReactNode;
}

export default function ClerkProvider({ children }: ClerkProviderProps) {
  return (
    <ClerkProviderBase
      publishableKey={clerkPublishableKey}
      tokenCache={tokenCache}
    >
      <ClerkLoaded>{children}</ClerkLoaded>
    </ClerkProviderBase>
  );
}
