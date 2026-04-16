import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Separator,
  Text,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === id);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
          <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
            <Text color="$color">Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>
              Go Back
            </Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <XStack p="$4" alignItems="center" gap="$2">
          <Button
            circular
            icon={<IconSymbol name="chevron.left" color="#3b3b3b" />}
            onPress={() => router.back()}
            backgroundColor="transparent"
            pressStyle={{ backgroundColor: "$backgroundPress" }}
          />
          <Text
            fontSize="$4"
            fontWeight="bold"
            color="$color"
            style={{ fontFamily: Fonts.rounded }}
          >
            Entry Details
          </Text>
        </XStack>

        <ScrollView flex={1} bg="$background">
          <YStack p="$4" gap="$4">
            <YStack gap="$2">
              <H2
                color="$color"
                style={{ fontFamily: Fonts.serif, fontWeight: "bold" }}
              >
                {entry.title}
              </H2>
              <XStack alignItems="center" gap="$2">
                <IconSymbol name="calendar" size={16} color="#8d5b4c" />
                <Text color="$color" opacity={0.6} fontSize="$3">
                  {formatDate(entry.date)}
                </Text>
              </XStack>
              {entry.mood && (
                <XStack mt="$1">
                  <Theme name="light">
                    <XStack
                      bg="$paper4"
                      px="$3"
                      py="$1"
                      borderRadius="$10"
                      borderColor="$paper5"
                      borderWidth={1}
                    >
                      <Text fontSize="$2" color="$paper10" fontWeight="bold">
                        Mood: {entry.mood}
                      </Text>
                    </XStack>
                  </Theme>
                </XStack>
              )}
            </YStack>

            <Separator borderColor="$borderColor" opacity={0.5} />

            <Paragraph
              color="$color"
              lineHeight={28}
              fontSize={18}
              style={{ fontFamily: Fonts.serif }}
            >
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
