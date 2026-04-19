import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOCK_JOURNAL_ENTRIES } from "@/constants/mockData";
import { Fonts } from "@/constants/theme";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Separator,
  Theme,
  XStack,
  YStack,
} from "tamagui";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = MOCK_JOURNAL_ENTRIES.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
          <YStack flex={1} ai="center" jc="center" p="$4">
            <Paragraph>Entry not found</Paragraph>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
        <YStack flex={1}>
          <XStack p="$4" ai="center" gap="$4">
            <Button
              icon={<IconSymbol name="chevron.left" size={24} color="$paper10" />}
              circular
              chromeless
              onPress={() => router.back()}
            />
            <H2 fontFamily={Fonts?.rounded} f={1}>Journal Entry</H2>
          </XStack>

          <ScrollView p="$4">
            <YStack gap="$4">
              <YStack gap="$1">
                <XStack ai="center" gap="$2">
                  <IconSymbol name="calendar" size={16} color="$paper10" opacity={0.6} />
                  <Paragraph color="$paper10" opacity={0.6}>
                    {entry.date}
                  </Paragraph>
                  <Separator vertical height={12} mx="$2" />
                  <IconSymbol name="clock.fill" size={16} color="$paper10" opacity={0.6} />
                  <Paragraph color="$paper10" opacity={0.6}>
                    {entry.time}
                  </Paragraph>
                </XStack>
                <H2 color="$paper11" fontFamily={Fonts?.serif}>
                  {entry.title}
                </H2>
              </YStack>

              <XStack gap="$2" ai="center">
                <Paragraph size="$3" fontWeight="bold" color="$paper10">
                  Mood:
                </Paragraph>
                <YStack bg="$paper4" px="$3" py="$1" borderRadius="$10">
                  <Paragraph size="$2" color="$paper10">
                    {entry.mood}
                  </Paragraph>
                </YStack>
              </XStack>

              <Separator />

              <Paragraph
                size="$5"
                lineHeight={28}
                fontFamily={Fonts?.serif}
                color="$paper11"
              >
                {entry.content}
              </Paragraph>

              <XStack gap="$2" flexWrap="wrap" mt="$4">
                {entry.tags.map((tag) => (
                  <YStack
                    key={tag}
                    bg="$paper2"
                    px="$3"
                    py="$1"
                    borderRadius="$4"
                    borderWidth={1}
                    borderColor="$paper3"
                  >
                    <Paragraph size="$2" color="$paper10">
                      #{tag}
                    </Paragraph>
                  </YStack>
                ))}
              </XStack>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
