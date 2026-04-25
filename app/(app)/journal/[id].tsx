import { IconSymbol } from "@/components/ui/icon-symbol";
import { mockJournalEntries } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Text,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Handle id if it's an array
  const journalId = Array.isArray(id) ? id[0] : id;

  const entry = mockJournalEntries.find((e) => e.id === journalId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
          <H2 color="$color">Entry not found</H2>
          <Button mt="$4" onPress={() => router.back()}>
            Go Back
          </Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <YStack flex={1}>
          {/* Header */}
          <XStack p="$4" alignItems="center" gap="$3">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color="#8d5b2d" />}
              onPress={() => router.back()}
              bg="transparent"
              pressStyle={{ bg: "$paper3" }}
            />
            <YStack>
              <Text fontSize="$3" color="$color" opacity={0.6}>
                {entry.date}
              </Text>
            </YStack>
          </XStack>

          <ScrollView p="$4" flex={1}>
            <YStack gap="$4" pb="$8">
              <H2
                color="$color"
                style={{ fontFamily: Fonts?.serif, lineHeight: 36 }}
              >
                {entry.title}
              </H2>

              <XStack>
                <Text
                  fontSize="$3"
                  px="$3"
                  py="$1.5"
                  borderRadius="$4"
                  backgroundColor="$paper4"
                  color="$paper10"
                  fontWeight="bold"
                >
                  {entry.mood}
                </Text>
              </XStack>

              <Paragraph
                fontSize="$6"
                lineHeight={28}
                color="$color"
                style={{
                  fontFamily: Fonts?.sans,
                  letterSpacing: 0.3,
                }}
              >
                {entry.content}
              </Paragraph>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
