import { useState, type ReactNode } from 'react';
import { DropZone } from 'react-aria-components/DropZone';
import { FileTrigger } from 'react-aria-components/FileTrigger';
import { Button } from 'react-aria-components/Button';
import { Text } from 'react-aria-components/Text';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { FileIcon, PlusIcon, UploadIcon, WarningIcon, XIcon } from '../icons/internal';
import { IconButton } from '../IconButton/IconButton';
import { cx } from '../utils/cx';
import styles from './FileUpload.module.css';

export interface FileUploadItem {
  id: string;
  name: string;
  /** 바이트 */
  size?: number;
  /** 사진 미리보기 주소 */
  previewUrl?: string;
  status?: 'uploading' | 'done' | 'error';
  /** 0~100(uploading일 때) */
  progress?: number;
  /** status가 error일 때 이유 */
  errorMessage?: string;
}

export interface FileUploadProps {
  label: string;
  /** image: 80 정사각 칸(사진 첨부). file: 끌어 놓는 칸 + 파일 줄 */
  variant?: 'image' | 'file';
  /** 올린 것들. 올리기(서버)는 쓰는 쪽이 하고 상태를 넘긴다 */
  items: FileUploadItem[];
  /** 고르거나 끌어 놓은 파일 */
  onSelect?: (files: File[]) => void;
  onRemove?: (id: string) => void;
  /** 'image/*', '.pdf' 등 */
  accept?: string[];
  /** 최대 개수. image는 칸에 "2/10" */
  maxCount?: number;
  description?: ReactNode;
  isDisabled?: boolean;
  className?: string;
}

/** 1,234,567 → "1.2MB" */
export function formatBytes(n: number) {
  if (n < 1024) return `${n}B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)}KB`;
  return `${(n / 1024 / 1024).toFixed(1).replace(/\.0$/, '')}MB`;
}

/** 사진·파일 첨부. 고른 파일을 넘겨주고, 올라간 상태를 받아 보여 준다. docs/specs/file-upload.md */
export function FileUpload({ label, variant = 'image', items, onSelect, onRemove, accept, maxCount, description, isDisabled, className }: FileUploadProps) {
  const full = maxCount !== undefined && items.length >= maxCount;
  const disabled = isDisabled || full;
  const [dragging, setDragging] = useState(false);
  const take = (files: File[]) => {
    const room = maxCount === undefined ? files.length : Math.max(0, maxCount - items.length);
    if (room > 0) onSelect?.(files.slice(0, room));
  };
  const trigger = (children: ReactNode, cls: string, aria?: string) => (
    <FileTrigger acceptedFileTypes={accept} allowsMultiple={maxCount !== 1} onSelect={(list) => list && take([...list])}>
      <Button className={cls} isDisabled={disabled} aria-label={aria}>
        {children}
      </Button>
    </FileTrigger>
  );

  return (
    <div className={cx(styles.root, className)} role="group" aria-label={label}>
      <div className={styles.label} aria-hidden="true">
        {label}
      </div>
      {variant === 'image' ? (
        <ul className={styles.tiles}>
          <li>
            {trigger(
              <>
                <PlusIcon />
                {maxCount !== undefined && (
                  <span className={styles.count}>
                    <span className={styles.countNow}>{items.length}</span>/{maxCount}
                  </span>
                )}
              </>,
              styles.add,
              maxCount !== undefined ? `사진 추가, ${maxCount}장 중 ${items.length}장` : '사진 추가',
            )}
          </li>
          {items.map((item) => (
            <li key={item.id} className={styles.tile} data-status={item.status}>
              {item.previewUrl ? <img src={item.previewUrl} alt={item.name} className={styles.img} /> : <span className={styles.imgEmpty}><FileIcon /></span>}
              {item.status === 'uploading' && (
                <span className={styles.tileProgress}>
                  <ProgressBar label={`${item.name} 올리는 중`} isLabelHidden isValueHidden value={item.progress} size="sm" />
                </span>
              )}
              {item.status === 'error' && (
                <span className={styles.tileError} role="img" aria-label={item.errorMessage ?? '올리지 못했어요'}>
                  <WarningIcon />
                </span>
              )}
              {onRemove && (
                <Button className={styles.remove} aria-label={`${item.name} 지우기`} onPress={() => onRemove(item.id)}>
                  <XIcon />
                </Button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <>
          <DropZone
            className={styles.dropzone}
            isDisabled={disabled}
            onDropEnter={() => setDragging(true)}
            onDropExit={() => setDragging(false)}
            onDrop={async (e) => {
              setDragging(false);
              const files = await Promise.all(e.items.filter((i) => i.kind === 'file').map((i) => (i as { getFile: () => Promise<File> }).getFile()));
              take(files.filter((f) => !accept || accept.some((a) => (a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : a.startsWith('.') ? f.name.toLowerCase().endsWith(a.toLowerCase()) : f.type === a))));
            }}
            data-dragging={dragging || undefined}
          >
            <span className={styles.dropIcon} aria-hidden="true">
              <UploadIcon />
            </span>
            <Text slot="label" className={styles.dropText}>
              파일을 끌어 놓거나
            </Text>
            {trigger('파일 고르기', styles.pick)}
          </DropZone>
          {items.length > 0 && (
            <ul className={styles.rows}>
              {items.map((item) => (
                <li key={item.id} className={styles.row} data-status={item.status}>
                  <span className={styles.thumb} aria-hidden="true">
                    {item.previewUrl ? <img src={item.previewUrl} alt="" /> : <FileIcon />}
                  </span>
                  <span className={styles.meta}>
                    <span className={styles.name}>{item.name}</span>
                    {item.status === 'uploading' ? (
                      <ProgressBar label={`${item.name} 올리는 중`} isLabelHidden isValueHidden value={item.progress} size="sm" />
                    ) : (
                      <span className={styles.sub} data-error={item.status === 'error' || undefined}>
                        {item.status === 'error' ? (item.errorMessage ?? '올리지 못했어요') : item.size !== undefined ? formatBytes(item.size) : ''}
                      </span>
                    )}
                  </span>
                  {onRemove && <IconButton icon={<XIcon />} accessibilityLabel={`${item.name} 지우기`} size="sm" onPress={() => onRemove(item.id)} />}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {description && <div className={styles.description}>{description}</div>}
    </div>
  );
}
