import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Sheet } from '@/components/ui/sheet';
export default function PrivacyScreen() {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ flex: 1, padding: 40 }}>
      <Pressable nativeID="open" accessibilityLabel="open-sheet" onPress={() => setOpen(true)}><Text>OPEN SHEET</Text></Pressable>
      <Text nativeID="state">{open ? 'visible-true' : 'visible-false'}</Text>
      <Sheet visible={open} onClose={() => setOpen(false)} title="Harness sheet"><Text>Body</Text></Sheet>
    </View>
  );
}
