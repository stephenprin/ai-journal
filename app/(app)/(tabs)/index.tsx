import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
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

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <YStack gap="$1" mb="$2">
              <H2
                color="$color"
                style={{ fontFamily: Fonts.rounded, fontWeight: "bold" }}
              >
                Journal History
              </H2>
              <Paragraph color="$color" opacity={0.6}>
                Your past reflections and memories
              </Paragraph>
            </YStack>

            {MOCK_JOURNAL_ENTRIES.map((entry) => (
              <Card
                key={entry.id}
                elevate
                p="$4"
                onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                backgroundColor="$backgroundHover"
                borderColor="$borderColor"
                borderWidth={1}
                pressStyle={{ scale: 0.98, backgroundColor: "$backgroundPress" }}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text
                      fontSize="$5"
                      fontWeight="bold"
                      color="$color"
                      style={{ fontFamily: Fonts.serif }}
                    >
                      {entry.title}
                    </Text>
                    <Text fontSize="$2" color="$color" opacity={0.5}>
                      {formatDate(entry.date)}
                    </Text>
                  </XStack>
                  <Paragraph
                    color="$color"
                    numberOfLines={2}
                    opacity={0.8}
                    style={{ fontFamily: Fonts.sans }}
                  >
                    {entry.content}
                  </Paragraph>
                  {entry.mood && (
                    <XStack mt="$2">
                      <Theme name="light">
                        <XStack
                          bg="$paper4"
                          px="$2"
                          py="$1"
                          borderRadius="$4"
                          borderColor="$paper5"
                          borderWidth={1}
                        >
                          <Text fontSize="$1" color="$paper10">
                            {entry.mood}
                          </Text>
                        </XStack>
                      </Theme>
                    </XStack>
                  )}
                </YStack>
              </Card>
            ))}
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
