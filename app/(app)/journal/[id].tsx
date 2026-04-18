import { IconSymbol } from '@/components/ui/icon-symbol';
import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, H2, Paragraph, ScrollView, Text, Theme, XStack, YStack } from 'tamagui';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
          <YStack flex={1} ai="center" jc="center" p="$4" gap="$4">
            <H2>Entry not found</H2>
            <Button onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} backgroundColor="$background">
          <XStack p="$4" ai="center" gap="$4">
            <Button
              circular
              icon={<IconSymbol name="chevron.left" color="$color" size={24} />}
              onPress={() => router.back()}
              backgroundColor="transparent"
              pressStyle={{ backgroundColor: '$backgroundHover' }}
            />
            <H2 color="$color" style={{ fontFamily: Fonts.rounded, flex: 1 }} numberOfLines={1}>
              {entry.title}
            </H2>
          </XStack>

          <ScrollView p="$4" contentContainerStyle={{ pb: 60 }}>
            <YStack gap="$4">
              <XStack gap="$4" ai="center">
                <XStack gap="$2" ai="center">
                  <IconSymbol name="calendar" size={16} color="$color" />
                  <Text color="$color" opacity={0.6}>
                    {new Date(entry.date).toLocaleDateString(undefined, {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </Text>
                </XStack>
                <XStack gap="$2" ai="center">
                  <IconSymbol name="book.fill" size={16} color="$color" />
                  <Text color="$color" opacity={0.6}>
                    {entry.mood}
                  </Text>
                </XStack>
              </XStack>

              <Paragraph
                color="$color"
                fontSize="$5"
                lineHeight={28}
                style={{ fontFamily: Fonts.serif }}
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
