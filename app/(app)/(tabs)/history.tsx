import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} p="$4">
          <YStack gap="$4" pb="$8">
            <H2 color="$color">Journal History</H2>
            {MOCK_JOURNAL_ENTRIES.map((entry) => (
              <Card
                key={entry.id}
                elevate
                p="$4"
                onPress={() => router.push(`/journal/${entry.id}`)}
                bg="$background"
                borderColor="$borderColor"
                borderWidth={1}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text fontWeight="bold" fontSize="$5" color="$color">
                      {entry.title}
                    </Text>
                    <Text fontSize="$3" opacity={0.6} color="$color">
                      {entry.date}
                    </Text>
                  </XStack>
                  <Paragraph numberOfLines={2} opacity={0.8} color="$color">
                    {entry.content}
                  </Paragraph>
                  <XStack gap="$2" alignItems="center">
                    <Text fontSize="$3" color="$color">
                      {entry.mood}
                    </Text>
                    <Card
                      bg={
                        entry.sentiment === "Positive"
                          ? "$green5"
                          : entry.sentiment === "Negative"
                          ? "$red5"
                          : "$gray5"
                      }
                      px="$2"
                      py="$1"
                      borderRadius="$2"
                    >
                      <Text fontSize="$2" color="white">
                        {entry.sentiment}
                      </Text>
                    </Card>
                  </XStack>
                </YStack>
              </Card>
            ))}
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
