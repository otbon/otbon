'use client';

import { Button, toast } from '@otbon/react';

// 앱 최상단에 <ToastProvider>가 한 번 있어야 한다(이 사이트는 레이아웃에 있다)
export default function Demo() {
  return (
    <>
      <Button variant="secondary" onPress={() => toast.show({ message: '저장했어요' })}>
        기본
      </Button>
      <Button variant="secondary" onPress={() => toast.show({ message: '찜 목록에 담았어요', icon: 'success' })}>
        성공
      </Button>
      <Button variant="secondary" onPress={() => toast.show({ message: '네트워크가 불안정해요. 다시 시도해 주세요', icon: 'error' })}>
        오류
      </Button>
      <Button
        variant="secondary"
        onPress={() => toast.show({ message: '글을 삭제했어요', action: { label: '실행 취소', onPress: () => toast.show({ message: '되돌렸어요' }) } })}
      >
        행동
      </Button>
    </>
  );
}
