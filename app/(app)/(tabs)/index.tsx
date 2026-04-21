import { mockJournalEntries } from "@/constants/mockData";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Card,
  H2,
  H4,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  Text,
} from "tamagui";

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <XStack justifyContent="space-between" alignItems="center">
              <H2 color="$color">Journal History</H2>
            </XStack>

            <YStack gap="$3">
              {mockJournalEntries.map((entry) => (
                <Card
                  key={entry.id}
                  elevate
                  bordered
                  p="$4"
                  pressStyle={{ scale: 0.98 }}
                  onPress={() => router.push(`/(app)/journal/${entry.id}`)}
                  backgroundColor="$background"
                  borderColor="$borderColor"
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <H4 color="$color">{entry.title}</H4>
                      <Text color="$color" opacity={0.6} fontSize="$2">
                        {entry.date}
                      </Text>
                    </XStack>
                    <Paragraph color="$color" numberOfLines={2} opacity={0.8}>
                      {entry.content}
                    </Paragraph>
                    <XStack gap="$2" mt="$2">
                      {entry.tags.map((tag) => (
                        <Theme key={tag} name="alt1">
                          <XStack
                            px="$2"
                            py="$1"
                            br="$4"
                            bg="$borderColor"
                            alignItems="center"
                          >
                            <Text fontSize="$1" color="$color">
                              #{tag}
                            </Text>
                          </XStack>
                        </Theme>
                      ))}
                    </XStack>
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
