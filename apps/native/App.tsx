import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { OtbonProvider, ToastProvider, useOtbon, type OtbonMode } from '@otbon/react-native';
import { sections } from './src/sections';

// 옷본 React Native 컴포넌트 미리보기. 웹 Storybook의 '모음'과 같은 내용을 기기에서 본다.
export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'Pretendard-Regular': require('pretendard/dist/public/static/Pretendard-Regular.otf'),
    'Pretendard-Medium': require('pretendard/dist/public/static/Pretendard-Medium.otf'),
    'Pretendard-SemiBold': require('pretendard/dist/public/static/Pretendard-SemiBold.otf'),
    'Pretendard-Bold': require('pretendard/dist/public/static/Pretendard-Bold.otf'),
  });
  const [mode, setMode] = useState<OtbonMode>('light');
  // 글꼴을 못 불러와도 빈 화면으로 멈추지 않고 기본 글꼴로 그린다
  if (!fontsLoaded && !fontError) return null;
  return (
    <SafeAreaProvider>
      <OtbonProvider mode={mode}>
        <ToastProvider>
          <Screen mode={mode} onToggle={() => setMode(mode === 'light' ? 'dark' : 'light')} />
        </ToastProvider>
      </OtbonProvider>
    </SafeAreaProvider>
  );
}

function Screen({ mode, onToggle }: { mode: OtbonMode; onToggle: () => void }) {
  const { t, text } = useOtbon();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.color.bg.surface }}>
      <StatusBar style={mode === 'light' ? 'dark' : 'light'} />
      <View style={[styles.header, { borderBottomColor: t.color.border.subtle }]}>
        <Text style={[text(t.type.titleMd), { color: t.color.fg.default }]}>옷본 미리보기</Text>
        <Pressable role="switch" aria-checked={mode === 'dark'} aria-label="다크 모드" onPress={onToggle} hitSlop={12}>
          <Text style={[text(t.type.labelMd), { color: t.color.fg.accent }]}>{mode === 'light' ? '다크로' : '라이트로'}</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 48 }}>
        {sections.map((s) => (
          <Section key={s.title} title={s.title}>
            {s.render()}
          </Section>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const { t, text } = useOtbon();
  return (
    <View style={{ paddingHorizontal: t.layout.margin.mobile, paddingTop: 24, gap: 12 }}>
      <Text style={[text(t.type.labelMd), { color: t.color.fg.tertiary }]}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 56, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1 },
});
