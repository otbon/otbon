import { MagnifyingGlass, Heart } from '@phosphor-icons/react';
import { useState } from 'react';
import { Button, Dialog, EmptyState, Skeleton, TextField, ToastProvider, toast } from '@otbon/react';
import preview from '../.storybook/preview';

const meta = preview.meta({ title: '피드백/모음', parameters: { controls: { disable: true } } });

export const ToastStory = meta.story({
  name: 'Toast',
  render: () => (
    <ToastProvider>
      <div className="sb-row">
        <Button variant="secondary" onPress={() => toast.show({ message: '저장했어요' })}>기본</Button>
        <Button variant="secondary" onPress={() => toast.show({ message: '찜 목록에 담았어요', icon: 'success' })}>성공</Button>
        <Button variant="secondary" onPress={() => toast.show({ message: '네트워크가 불안정해요. 다시 시도해 주세요', icon: 'error' })}>오류</Button>
        <Button variant="secondary" onPress={() => toast.show({ message: '글을 삭제했어요', action: { label: '실행 취소', onPress: () => toast.show({ message: '되돌렸어요' }) } })}>행동</Button>
        <Button variant="secondary" onPress={() => toast.show({ message: '주문하신 굿즈가 출고되었어요. 배송 조회는 주문 내역에서 확인할 수 있어요', action: { label: '보기', onPress: () => {} } })}>두 줄</Button>
      </div>
    </ToastProvider>
  ),
});

function DialogDemo(props: Partial<React.ComponentProps<typeof Dialog>> & { label: string }) {
  const [open, setOpen] = useState(false);
  const { label, ...rest } = props;
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>{label}</Button>
      <Dialog isOpen={open} onOpenChange={setOpen} title="" {...rest} />
    </>
  );
}

export const DialogStory = meta.story({
  name: 'Dialog',
  render: () => (
    <div className="sb-row">
      <DialogDemo label="alert" variant="alert" title="결제에 실패했어요" description="카드 정보를 확인한 뒤 다시 시도해 주세요." />
      <DialogDemo label="confirm" title="로그아웃할까요?" confirmLabel="로그아웃" />
      <DialogDemo label="danger" variant="danger" title="글을 삭제할까요?" description="삭제한 글은 되돌릴 수 없어요." confirmLabel="삭제" />
      <DialogDemo label="처리 중" title="주문을 취소할까요?" description="결제한 금액은 3영업일 안에 돌려드려요." confirmLabel="주문 취소" onConfirm={() => new Promise((r) => setTimeout(r, 1500))} />
      <DialogDemo label="입력" title="목록 이름을 바꿀까요?" confirmLabel="저장">
        <TextField label="목록 이름" defaultValue="여름 굿즈" />
      </DialogDemo>
    </div>
  ),
});

export const SkeletonStory = meta.story({
  name: 'Skeleton',
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Skeleton variant="circle" width={40} />
        <div style={{ flex: 1 }}>
          <Skeleton lines={2} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[0, 1].map((i) => (
          <div key={i} style={{ display: 'grid', gap: 8 }}>
            <Skeleton variant="rect" height={160} radius="var(--ob-radius-thumbnail)" />
            <Skeleton lines={2} />
          </div>
        ))}
      </div>
    </div>
  ),
});

export const EmptyStateStory = meta.story({
  name: 'EmptyState',
  render: () => (
    <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
      <EmptyState icon={<Heart />} title="아직 찜한 굿즈가 없어요" description="마음에 드는 굿즈에 ♡를 눌러 보세요" action={<Button variant="secondary" size="sm">둘러보기</Button>} />
      <EmptyState icon={<MagnifyingGlass />} title="‘포카 바인더’ 검색 결과가 없어요" description="다른 말로 검색해 보세요" />
    </div>
  ),
});
