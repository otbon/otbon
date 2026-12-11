// 컴포넌트 문서의 미리보기. 파일 소스가 그대로 '코드'에 보인다(ADR-0013).
'use client';

import type { ComponentType } from 'react';
import Button from './button';
import IconButton from './icon-button';
import TextButton from './text-button';
import TextField from './text-field';
import TextArea from './text-area';
import Select from './select';
import Checkbox from './checkbox';
import Radio from './radio';
import Switch from './switch';
import Badge from './badge';
import Tag from './tag';
import Avatar from './avatar';
import Card from './card';
import ListItem from './list-item';
import Divider from './divider';
import Toast from './toast';
import Dialog from './dialog';
import Skeleton from './skeleton';
import Spinner from './spinner';
import EmptyState from './empty-state';
import BottomSheet from './bottom-sheet';
import Tooltip from './tooltip';
import Menu from './menu';
import TopBar from './top-bar';
import TabBar from './tab-bar';
import Tabs from './tabs';
import SearchField from './search-field';
import SegmentedControl from './segmented-control';
import Banner from './banner';
import ProgressBar from './progress-bar';
import Slider from './slider';
import OtpField from './otp-field';
import Stepper from './stepper';
import Rating from './rating';
import Accordion from './accordion';
import Pagination from './pagination';
import Breadcrumb from './breadcrumb';
import Popover from './popover';
import Carousel from './carousel';
import Timeline from './timeline';
import Drawer from './drawer';
import Fab from './fab';
import SplitButton from './split-button';
import Table from './table';
import SideNav from './side-nav';
import DatePicker from './date-picker';
import TimePicker from './time-picker';
import QuantityPicker from './quantity-picker';
import FileUpload from './file-upload';

export const DEMOS: Record<string, ComponentType> = {
  'button': Button,
  'icon-button': IconButton,
  'text-button': TextButton,
  'text-field': TextField,
  'text-area': TextArea,
  'select': Select,
  'checkbox': Checkbox,
  'radio': Radio,
  'switch': Switch,
  'badge': Badge,
  'tag': Tag,
  'avatar': Avatar,
  'card': Card,
  'list-item': ListItem,
  'divider': Divider,
  'toast': Toast,
  'dialog': Dialog,
  'skeleton': Skeleton,
  'spinner': Spinner,
  'empty-state': EmptyState,
  'bottom-sheet': BottomSheet,
  'tooltip': Tooltip,
  'menu': Menu,
  'top-bar': TopBar,
  'tab-bar': TabBar,
  'tabs': Tabs,
  'search-field': SearchField,
  'segmented-control': SegmentedControl,
  'banner': Banner,
  'progress-bar': ProgressBar,
  'slider': Slider,
  'otp-field': OtpField,
  'stepper': Stepper,
  'rating': Rating,
  'accordion': Accordion,
  'pagination': Pagination,
  'breadcrumb': Breadcrumb,
  'popover': Popover,
  'carousel': Carousel,
  'timeline': Timeline,
  'drawer': Drawer,
  'fab': Fab,
  'split-button': SplitButton,
  'table': Table,
  'side-nav': SideNav,
  'date-picker': DatePicker,
  'time-picker': TimePicker,
  'quantity-picker': QuantityPicker,
  'file-upload': FileUpload,
};

/** 서버 페이지에서 이름으로 미리보기를 그린다 */
export function DemoView({ slug }: { slug: string }) {
  const Demo = DEMOS[slug];
  return Demo ? <Demo /> : null;
}
