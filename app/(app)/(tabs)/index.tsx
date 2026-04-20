import { useRouter } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';
import { Theme, XStack, YStack, Text, Card, H4, Paragraph } from 'tamagui';

import { mockEntries } from '@/constants/mockData';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HistoryScreen() {
  const router = useRouter();

  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background" p="$4">
        <XStack ai="center" jc="space-between" mb="$4" mt="$6">
          <H4 style={{ fontFamily: Fonts.rounded }}>Journal History</H4>
          <IconSymbol name="book.fill" size={24} color="$color" />
        </XStack>

        <FlatList
          data={mockEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card
              elevate
              size="$4"
              bordered
              mb="$4"
              onPress={() => router.push(`/journal/${item.id}`)}
              pressStyle={{ scale: 0.98 }}
            >
              <Card.Header padded>
                <XStack jc="space-between" ai="center">
                  <H4 style={{ fontFamily: Fonts.rounded }}>{item.title}</H4>
                  <Text fontSize="$6">{item.mood}</Text>
                </XStack>
                <Paragraph theme="alt2" size="$2">
                  {item.date}
                </Paragraph>
              </Card.Header>
              <Card.Footer padded>
                <Paragraph numberOfLines={2} size="$3">
                  {item.content}
                </Paragraph>
              </Card.Footer>
            </Card>
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </YStack>
    </Theme>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 20,
  },
});
