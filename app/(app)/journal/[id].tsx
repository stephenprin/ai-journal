import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, ScrollView } from 'react-native';
import { H2, Paragraph, Text, Theme, YStack, useTheme, Button } from 'tamagui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mockEntries } from '@/constants/mockData';

function JournalDetailContent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const theme = useTheme();

  const entryId = Array.isArray(id) ? id[0] : id;
  const entry = mockEntries.find((e) => e.id === entryId);

  if (!entry) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background.get() }]}>
        <YStack padding="$4" alignItems="center" justifyContent="center" flex={1}>
          <Text>Entry not found</Text>
          <Button onPress={() => router.back()}>Go Back</Button>
        </YStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background.get() }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <YStack padding="$4" space="$4">
          <YStack space="$1">
            <H2>{entry.title}</H2>
            <Text theme="alt2">{entry.date}</Text>
          </YStack>

          <Paragraph size="$5" lineHeight={28}>
            {entry.content}
          </Paragraph>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function JournalDetailScreen() {
  return (
    <Theme name="paper">
      <JournalDetailContent />
    </Theme>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});
