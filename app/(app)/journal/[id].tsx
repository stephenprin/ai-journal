import { mockJournalEntries } from "@/constants/mockData";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Theme,
  XStack,
  YStack,
  Text,
} from "tamagui";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fdfaf6" }}>
          <YStack flex={1} justifyContent="center" alignItems="center" p="$4">
            <Text color="$color">Entry not found</Text>
            <Button onPress={() => router.back()} mt="$4">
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
        <ScrollView p="$4">
          <YStack gap="$4">
            <XStack alignItems="center" gap="$2">
              <Button
                circular
                icon={<IconSymbol name="chevron.left" size={24} color="$color" />}
                onPress={() => router.back()}
                chromeless
              />
              <Text fontSize="$4" color="$color">Back</Text>
            </XStack>

            <YStack gap="$2">
              <H2 color="$color">{entry.title}</H2>
              <Text fontSize="$2" color="$color" opacity={0.5}>
                {entry.date}
              </Text>
            </YStack>

            <Paragraph color="$color" lineHeight={24} fontSize="$5">
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
