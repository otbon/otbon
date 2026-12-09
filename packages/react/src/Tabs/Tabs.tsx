import type { ReactNode } from "react";
import {
  SelectionIndicator,
  Tab,
  TabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
} from "react-aria-components/Tabs";
import styles from "./Tabs.module.css";

export interface TabsItem {
  id: string;
  label: string;
  /** 탭 옆 개수("리뷰 128") */
  count?: number;
  isDisabled?: boolean;
}

export interface TabsProps {
  items: TabsItem[];
  selectedId?: string;
  defaultSelectedId?: string;
  onChange?: (id: string) => void;
  /** fixed: 너비를 똑같이(2~4개) · scrollable: 글자 너비만큼 가로 스크롤(5개 이상) */
  variant?: "fixed" | "scrollable";
  size?: "md" | "sm";
  /** 탭 목록 이름(스크린리더) */
  accessibilityLabel?: string;
  /** TabPanel들 */
  children?: ReactNode;
  className?: string;
}

/** 한 화면 안에서 내용 묶음을 바꿔 보는 탭. docs/specs/tabs.md */
export function Tabs({
  items,
  selectedId,
  defaultSelectedId,
  onChange,
  variant = "fixed",
  size = "md",
  accessibilityLabel,
  children,
  className,
}: TabsProps) {
  return (
    <AriaTabs
      selectedKey={selectedId}
      defaultSelectedKey={defaultSelectedId}
      onSelectionChange={onChange ? (k) => onChange(String(k)) : undefined}
      disabledKeys={items.filter((i) => i.isDisabled).map((i) => i.id)}
      className={[styles.root, className].filter(Boolean).join(" ")}
    >
      <div className={styles.listWrap}>
        <TabList
          aria-label={accessibilityLabel}
          className={styles.list}
          data-layout={variant}
          data-size={size}
        >
          {items.map((item) => (
            <Tab
              key={item.id}
              id={item.id}
              className={styles.tab}
              aria-label={
                item.count !== undefined
                  ? `${item.label} ${item.count}`
                  : undefined
              }
            >
              <span className={styles.label}>{item.label}</span>
              {item.count !== undefined && (
                <span className={styles.count}>
                  {item.count.toLocaleString("ko-KR")}
                </span>
              )}
              <SelectionIndicator className={styles.indicator} />
            </Tab>
          ))}
        </TabList>
      </div>
      {children}
    </AriaTabs>
  );
}

export interface TabPanelProps {
  /** items의 id와 같게 */
  id: string;
  children?: ReactNode;
  className?: string;
}

export function TabPanel({ id, children, className }: TabPanelProps) {
  return (
    <AriaTabPanel
      id={id}
      className={[styles.panel, className].filter(Boolean).join(" ")}
    >
      {children}
    </AriaTabPanel>
  );
}
