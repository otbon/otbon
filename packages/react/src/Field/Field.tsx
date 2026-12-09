import type { ReactNode } from 'react';
import { FieldError } from 'react-aria-components/FieldError';
import { Label } from 'react-aria-components/Label';
import { Text } from 'react-aria-components/Text';
import { WarningIcon } from '../icons/internal';
import styles from './Field.module.css';

/** 입력창 위 라벨. 필수면 * 를 붙인다(스크린리더는 '필수'를 따로 읽는다) */
export function FieldLabel({ children, isRequired, isHidden }: { children: ReactNode; isRequired?: boolean; isHidden?: boolean }) {
  return (
    <Label className={isHidden ? styles.hidden : styles.label}>
      {children}
      {isRequired && (
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      )}
    </Label>
  );
}

/** 입력창 아래: 도움말 또는 오류 문구, 오른쪽에 글자 수 */
export function FieldFooter({ description, errorMessage, count }: { description?: ReactNode; errorMessage?: ReactNode; count?: ReactNode }) {
  return (
    <div className={styles.footer}>
      {/* 오류가 있으면 도움말 자리를 오류 문구가 대신한다 */}
      <FieldError className={styles.error}>
        {({ validationErrors }) => {
          const text = errorMessage ?? validationErrors.join(' ');
          // 문구 없이 오류 표시만 할 때(isInvalid)는 아이콘만 남지 않게 아무것도 그리지 않는다
          if (!text) return null;
          return (
          <>
            <span className={styles.errorIcon}>
              <WarningIcon />
            </span>
            {text}
          </>
          );
        }}
      </FieldError>
      {description && (
        <Text slot="description" className={styles.description} data-field-description>
          {description}
        </Text>
      )}
      {count}
    </div>
  );
}

export { styles as fieldStyles };
