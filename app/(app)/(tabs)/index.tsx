import { MOCK_ENTRIES } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H1,
  Paragraph,
  ScrollView,
  Theme,
  useTheme,
  YStack,
} from "tamagui";

export default function HistoryScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <H1
              style={{
                fontFamily: Fonts.rounded,
                fontSize: 32,
              }}
            >
              History
            </H1>

            <YStack gap="$3">
              {MOCK_ENTRIES.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  padding="$4"
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  pressStyle={{ scale: 0.98 }}
                >
                  <YStack gap="$2">
                    <Paragraph
                      fontWeight="bold"
                      fontSize="$5"
                      color="$color"
                      style={{ fontFamily: Fonts.rounded }}
                    >
                      {entry.title}
                    </Paragraph>
                    <Paragraph
                      color="$color"
                      opacity={0.6}
                      fontSize="$3"
                      numberOfLines={2}
                    >
                      {entry.content}
                    </Paragraph>
                    <Paragraph color="$paper6" fontSize="$2">
                      {entry.date}
                    </Paragraph>
                  </YStack>
                </Card>
              ))}
            </YStack>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
