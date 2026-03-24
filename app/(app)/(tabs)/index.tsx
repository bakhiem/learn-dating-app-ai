import { GlassButton } from "@/components/glass/GlassButton";
import { useClerk } from "@clerk/expo";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const StartPage = () => {
  const { signOut } = useClerk();

  return (
    <SafeAreaView>
      <Text>StartPageahihi</Text>
      <GlassButton
        label="Sign out"
        onPress={() => {
          signOut();
        }}
      ></GlassButton>
    </SafeAreaView>
  );
};

export default StartPage;
