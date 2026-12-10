'use client';

import { Breadcrumb } from '@otbon/react';

export default function Demo() {
  return <Breadcrumb items={[{ label: '가구', href: '#' }, { label: '침대', href: '#' }, { label: '침대 프레임' }]} />;
}
