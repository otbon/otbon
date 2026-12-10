import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Badge, Button, EmptyState, List, ListItem, OtbonProvider, TextField, ToastProvider, TopBar, toast, useOtbon } from '@otbon/react-native';
// 이 프로젝트의 브랜드 토큰. otbon.config.json 을 고치고 npm run otbon:build 로 다시 만든다.
import themes from './otbon/dist/native';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'Pretendard-Regular': require('pretendard/dist/public/static/Pretendard-Regular.otf'),
    'Pretendard-Medium': require('pretendard/dist/public/static/Pretendard-Medium.otf'),
    'Pretendard-SemiBold': require('pretendard/dist/public/static/Pretendard-SemiBold.otf'),
    'Pretendard-Bold': require('pretendard/dist/public/static/Pretendard-Bold.otf'),
  });
  const scheme = useColorScheme();
  // 글꼴을 못 불러와도 빈 화면에 멈추지 않고 기본 글꼴로 그린다
  if (!fontsLoaded && !fontError) return null;
  return (
    <SafeAreaProvider>
      <OtbonProvider themes={themes}>
        <ToastProvider>
          <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
          <Home />
        </ToastProvider>
      </OtbonProvider>
    </SafeAreaProvider>
  );
}

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

// 첫 화면 예시. 지우고 시작해도 된다.
function Home() {
  const { t } = useOtbon();
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: 'otbon.config.json 에서 브랜드 색 바꾸기', done: false },
    { id: 2, title: 'DESIGN.md 읽어 보기', done: true },
  ]);
  const [draft, setDraft] = useState('');

  const add = () => {
    const title = draft.trim();
    if (!title) return;
    setTodos((list) => [...list, { id: Date.now(), title, done: false }]);
    setDraft('');
    toast.show({ message: '할 일을 추가했어요', icon: 'success' });
  };
  const toggle = (id: number) => setTodos((list) => list.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));

  return (
    <View style={[styles.screen, { backgroundColor: t.color.bg.surface }]}>
      <TopBar variant="large" title="할 일" withSafeArea />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: t.space['3xl'] }}>
        <View style={[styles.add, { paddingHorizontal: t.layout.margin.mobile, paddingVertical: t.space.lg, gap: t.space.sm }]}>
          <View style={styles.grow}>
            <TextField label="새 할 일" isLabelHidden placeholder="할 일을 입력하세요" value={draft} onChange={setDraft} onSubmit={add} />
          </View>
          <Button size="lg" onPress={add} isDisabled={!draft.trim()}>
            추가
          </Button>
        </View>
        {todos.length ? (
          <List accessibilityLabel="할 일 목록">
            {todos.map((item) => (
              <ListItem
                key={item.id}
                title={item.title}
                onPress={() => toggle(item.id)}
                end={item.done ? <Badge tone="success">완료</Badge> : <Badge>진행 중</Badge>}
              />
            ))}
          </List>
        ) : (
          <EmptyState title="할 일이 없어요" description="위 입력란에 첫 할 일을 적어 보세요." />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  add: { flexDirection: 'row', alignItems: 'flex-end' },
  grow: { flex: 1 },
});
