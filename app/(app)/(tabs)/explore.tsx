import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  H2,
  Input,
  Label,
  Paragraph,
  ScrollView,
  TextArea,
  Theme,
  YStack,
} from 'tamagui';

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fdfaf6' }}>
        <YStack flex={1} p="$4" gap="$4">
          <YStack gap="$1">
            <H2 style={{ fontFamily: Fonts.serif, color: '$paper11' }}>New Entry</H2>
            <Paragraph opacity={0.6}>Capture your thoughts and feelings</Paragraph>
          </YStack>

          <ScrollView showsVerticalScrollIndicator={false}>
            <YStack gap="$4">
              <YStack gap="$2">
                <Label style={{ color: '$paper11', fontWeight: 'bold' }}>Title</Label>
                <Input
                  placeholder="Give your entry a title..."
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  backgroundColor="white"
                />
              </YStack>

              <YStack gap="$2">
                <Label style={{ color: '$paper11', fontWeight: 'bold' }}>How are you feeling?</Label>
                <Input
                  placeholder="e.g. Peaceful, Excited, Productive..."
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  backgroundColor="white"
                />
              </YStack>

              <YStack gap="$2">
                <Label style={{ color: '$paper11', fontWeight: 'bold' }}>Your Reflections</Label>
                <TextArea
                  placeholder="Start writing..."
                  borderColor="$borderColor"
                  focusStyle={{ borderColor: '$paper10' }}
                  backgroundColor="white"
                  minHeight={200}
                />
              </YStack>

              <Button
                mt="$4"
                size="$4"
                backgroundColor="$paper6"
                color="white"
                icon={<IconSymbol name="pencil" color="white" size={20} />}
                onPress={() => alert('Entry saved! (This is a placeholder)')}>
                Save Entry
              </Button>
            </YStack>
          </ScrollView>
        </YStack>
      </SafeAreaView>
    </Theme>
  );
}
