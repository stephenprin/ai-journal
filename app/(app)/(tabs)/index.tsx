import { mockEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H3,
  Paragraph,
  Theme,
  XStack,
  YStack,
  useTheme,
} from "tamagui";

function InnerHistoryScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <YStack flex={1} p="$4" gap="$4">
        <H2 color="$color">Your History</H2>

        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
          renderItem={({ item }) => (
            <Card
              elevate
              padding="$4"
              bordered
              onPress={() => router.push(`/(app)/journal/${item.id}`)}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.96 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <H3 color="$color" size="$6" flex={1}>{item.title}</H3>
                  <Paragraph color="$color" opacity={0.5} size="$2">
                    {item.date}
                  </Paragraph>
                </XStack>
                <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                  {item.content}
                </Paragraph>
              </YStack>
            </Card>
          )}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <InnerHistoryScreen />
    </Theme>
  );
}
