import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack, Spacer } from 'tamagui';
import { mockEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EntryDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entry = mockEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} justifyContent="center" alignItems="center" padding="$4">
            <Text>Entry not found</Text>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1}>
          <XStack padding="$4" alignItems="center" gap="$2">
            <Button
              icon={<IconSymbol name="chevron.left" color="$paper10" />}
              circular
              onPress={() => router.back()}
              backgroundColor="transparent"
            />
            <H2 numberOfLines={1} flex={1}>{entry.title}</H2>
          </XStack>

          <ScrollView flex={1} paddingHorizontal="$4">
            <YStack gap="$4" paddingBottom="$10">
              <XStack justifyContent="space-between" alignItems="center">
                <XStack gap="$2" alignItems="center">
                  <IconSymbol name="calendar" size={18} color="$gray10" />
                  <Text color="$gray10">{entry.date}</Text>
                </XStack>
                <XStack gap="$2" alignItems="center" backgroundColor="$paper4" paddingHorizontal="$3" paddingVertical="$1" borderRadius="$4">
                  <IconSymbol name="pencil" size={16} color="$paper10" />
                  <Text fontWeight="bold" color="$paper10">{entry.mood}</Text>
                </XStack>
              </XStack>

              <Spacer size="$2" />

              <Paragraph fontSize="$5" lineHeight={28}>
                {entry.content}
              </Paragraph>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
