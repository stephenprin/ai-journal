import { Link } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, H2, Paragraph, ScrollView, Text, XStack, YStack } from "tamagui";

import { mockJournalEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";

export default function HistoryScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
      <ScrollView p="$4" bg="$background">
        <YStack gap="$4">
          <H2
            color="$color"
            style={{ fontFamily: Fonts?.rounded, marginBottom: 10 }}
          >
            Journal History
          </H2>

          {mockJournalEntries.map((entry) => (
            <Link key={entry.id} href={`/(app)/journal/${entry.id}`} asChild>
              <Card
                elevate
                p="$4"
                backgroundColor="$background"
                bordered
                pressStyle={{ scale: 0.98, opacity: 0.9 }}
              >
                <YStack gap="$2">
                  <XStack justifyContent="space-between" alignItems="center">
                    <Text
                      fontWeight="bold"
                      fontSize="$6"
                      color="$color"
                      style={{ fontFamily: Fonts?.serif }}
                    >
                      {entry.title}
                    </Text>
                    <Text fontSize="$3" color="$color" opacity={0.6}>
                      {entry.date}
                    </Text>
                  </XStack>
                  <Paragraph
                    numberOfLines={2}
                    color="$color"
                    opacity={0.8}
                    style={{ fontFamily: Fonts?.sans }}
                  >
                    {entry.content}
                  </Paragraph>
                  <XStack mt="$2">
                    <Text
                      fontSize="$2"
                      px="$2"
                      py="$1"
                      borderRadius="$2"
                      backgroundColor="$paper4"
                      color="$paper10"
                      fontWeight="bold"
                    >
                      {entry.mood}
                    </Text>
                  </XStack>
                </YStack>
              </Card>
            </Link>
          ))}
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
