import { mockEntries } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import { Card, H2, Paragraph, ScrollView, Theme, XStack, YStack } from 'tamagui';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <ScrollView backgroundColor="$background" padding="$4">
        <YStack gap="$4" paddingBottom="$8">
          <H2 color="$color" marginBottom="$2">Journal History</H2>

          {mockEntries.map((entry) => (
            <Card
              key={entry.id}
              elevate
              bordered
              padding="$4"
              onPress={() => router.push(`/journal/${entry.id}`)}
              hoverStyle={{ scale: 0.98 }}
              pressStyle={{ scale: 0.95 }}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <Paragraph fontWeight="bold" fontSize="$6" color="$color">
                    {entry.title}
                  </Paragraph>
                  <Paragraph fontSize="$3" color="$color" opacity={0.6}>
                    {entry.date}
                  </Paragraph>
                </XStack>
                <Paragraph numberOfLines={2} color="$color" opacity={0.8}>
                  {entry.content}
                </Paragraph>
              </YStack>
            </Card>
          ))}
        </YStack>
      </ScrollView>
    </Theme>
  );
}
