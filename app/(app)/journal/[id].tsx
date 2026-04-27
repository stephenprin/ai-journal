import { mockEntries } from '@/constants/mockData';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Button, H2, Paragraph, ScrollView, Theme, YStack, useTheme } from 'tamagui';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JournalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <Theme name="paper">
        <YStack f={1} ai="center" jc="center" bg="$background">
          <Paragraph color="$color">Entry not found</Paragraph>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </Theme>
    );
  }

  return (
    <Theme name="paper">
      <Stack.Screen
        options={{
          headerTitle: 'Entry Details',
          headerShown: true,
          headerStyle: { backgroundColor: theme.background.get() },
          headerTintColor: theme.color.get(),
          headerLeft: () => (
            <Button
              icon={<IconSymbol name="chevron.left" size={24} color={theme.color.get() as any} />}
              onPress={() => router.back()}
              circular
              chromeless
              marginLeft="$2"
            />
          ),
        }}
      />
      <ScrollView backgroundColor="$background" padding="$4">
        <YStack gap="$4" paddingBottom="$8">
          <H2 color="$color">{entry.title}</H2>

          <Paragraph fontSize="$3" color="$color" opacity={0.6}>
            {entry.date}
          </Paragraph>

          <Paragraph fontSize="$5" lineHeight={24} color="$color">
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </Theme>
  );
}
