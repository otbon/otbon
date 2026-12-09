'use client';

import { useState } from 'react';
import { Badge, Button, EmptyState, List, ListItem, TextField, TopBar, toast } from '@otbon/react';

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

// 첫 화면 예시. 지우고 시작해도 된다.
export default function Page() {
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
  const toggle = (id: number) => setTodos((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div className="shell">
      <TopBar variant="large" title="할 일" />
      <main className="page">
        <form
          className="add"
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <TextField label="새 할 일" isLabelHidden placeholder="할 일을 입력하세요" size="lg" value={draft} onChange={setDraft} />
          <Button type="submit" size="lg" isDisabled={!draft.trim()}>
            추가
          </Button>
        </form>
        {todos.length ? (
          <List aria-label="할 일 목록" className="bleed">
            {todos.map((t) => (
              <ListItem
                key={t.id}
                title={t.title}
                onPress={() => toggle(t.id)}
                end={t.done ? <Badge tone="success">완료</Badge> : <Badge>진행 중</Badge>}
              />
            ))}
          </List>
        ) : (
          <EmptyState title="할 일이 없어요" description="위 입력란에 첫 할 일을 적어 보세요." />
        )}
      </main>
    </div>
  );
}
