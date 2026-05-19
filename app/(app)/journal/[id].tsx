import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Text, ScrollView, SafeAreaView } from 'react-native';
import { Theme, Button, YStack, H1, Paragraph, XStack, useTheme } from 'tamagui';
import { mockJournalEntries } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockJournalEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
          <YStack f={1} ai="center" jc="center" p="$4">
            <Text>Entry not found</Text>
            <Button mt="$4" onPress={() => router.back()}>Go Back</Button>
          </YStack>
        </SafeAreaView>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.get() }}>
        <Stack.Screen
          options={{
            title: 'Entry Details',
            headerShown: true,
            headerLeft: () => (
              <Button
                chromeless
                onPress={() => router.back()}
                icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get()} />}
              />
            ),
          }}
        />
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <YStack gap="$4">
            <XStack jc="space-between" ai="center">
              <Text style={{ fontFamily: Fonts.rounded, color: theme.color.get(), opacity: 0.6 }}>
                {entry.date}
              </Text>
            </XStack>
            <H1 style={{ fontFamily: Fonts.rounded, color: theme.color.get() }}>
              {entry.title}
            </H1>
            <Paragraph size="$5" style={{ fontFamily: Fonts.serif, color: theme.color.get(), lineHeight: 28 }}>
              {entry.content}
            </Paragraph>
          </YStack>
        </ScrollView>
      </SafeAreaView>
    </Theme>
  );
}
