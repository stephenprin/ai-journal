import { mockEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H1,
  H4,
  Paragraph,
  ScrollView,
  Theme,
  useTheme,
  XStack,
  YStack,
} from "tamagui";

export default function HistoryScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <Theme name="paper">
        <ScrollView flex={1} bg="$background" p="$4">
          <YStack gap="$4">
            <H1
              color="$color"
              style={{
                fontFamily: Fonts.rounded,
              }}
            >
              History
            </H1>

            <YStack gap="$3">
              {mockEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  p="$4"
                  onPress={() => router.push(`/journal/${entry.id}`)}
                  backgroundColor="$background"
                  borderColor="$borderColor"
                  borderWidth={1}
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <H4 color="$paper10" style={{ fontFamily: Fonts.rounded }}>
                        {entry.title}
                      </H4>
                      <Paragraph color="$color" opacity={0.5} size="$2">
                        {entry.date}
                      </Paragraph>
                    </XStack>
                    <Paragraph color="$color" numberOfLines={2}>
                      {entry.content}
                    </Paragraph>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </Theme>
    </SafeAreaView>
  );
}
