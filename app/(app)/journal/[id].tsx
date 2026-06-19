import { mockEntries } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, Text, Theme, YStack, useTheme } from 'tamagui';

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <YStack f={1} ai="center" jc="center" p="$4" gap="$4">
          <Text color="$color">Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
      <ScrollView>
        <YStack p="$4" gap="$4">
          <Button
            alignSelf="flex-start"
            onPress={() => router.back()}
            chromeless
            p={0}
            color="$paper6"
          >
            ← Back
          </Button>
          <YStack gap="$2">
            <H2 color="$color" fontFamily="$rounded">{entry.title}</H2>
            <Text color="$color" opacity={0.6} fontSize="$4">
              {entry.date}
            </Text>
          </YStack>
          <Paragraph fontSize="$5" lineHeight={28} color="$color" fontFamily="$serif">
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}
