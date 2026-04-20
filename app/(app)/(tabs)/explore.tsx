import { Theme, YStack, H4, Paragraph, Button, TextArea, XStack } from 'tamagui';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function NewEntryScreen() {
  return (
    <Theme name="paper">
      <YStack f={1} backgroundColor="$background" p="$4">
        <XStack ai="center" jc="space-between" mb="$4" mt="$6">
          <H4 style={{ fontFamily: Fonts.rounded }}>New Entry</H4>
          <IconSymbol name="plus" size={24} color="$color" />
        </XStack>

        <YStack gap="$4" f={1}>
          <Paragraph theme="alt2">How are you feeling today?</Paragraph>

          <TextArea
            placeholder="Write your thoughts here..."
            f={1}
            borderWidth={1}
            borderColor="$borderColor"
            p="$3"
            textAlignVertical="top"
          />

          <Button
            backgroundColor="$borderColor"
            color="white"
            size="$5"
            onPress={() => alert('Entry saved! (Mock)')}
          >
            Save Entry
          </Button>
        </YStack>
      </YStack>
    </Theme>
  );
}
