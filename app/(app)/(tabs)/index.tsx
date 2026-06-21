import { FlatList, StyleSheet } from 'react-native';
import { Card, H2, H4, Paragraph, Text, Theme, XStack, YStack, useTheme } from 'tamagui';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries, JournalEntry } from '@/constants/mockData';
import { IconSymbol } from '@/components/ui/icon-symbol';

function HistoryContent() {
  const router = useRouter();
  const theme = useTheme();

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <Card
      elevate
      size="$4"
      bordered
      animation="bouncy"
      hoverStyle={{ scale: 0.975 }}
      pressStyle={{ scale: 0.95 }}
      onPress={() => router.push(`/journal/${item.id}`)}
      marginBottom="$4"
    >
      <Card.Header padded>
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <H4>{item.title}</H4>
            <Text theme="alt2" size="$2">{item.date}</Text>
          </YStack>
          <IconSymbol name="chevron.right" size={20} color={theme.color.get()} />
        </XStack>
      </Card.Header>
      <Card.Footer padded>
        <Paragraph numberOfLines={2} theme="alt1">
          {item.content}
        </Paragraph>
      </Card.Footer>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background.get() }]}>
      <YStack padding="$4" flex={1}>
        <H2 marginBottom="$4">Journal History</H2>
        <FlatList
          data={mockEntries}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </YStack>
    </SafeAreaView>
  );
}

export default function HistoryScreen() {
  return (
    <Theme name="paper">
      <HistoryContent />
    </Theme>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
});
