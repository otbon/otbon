'use client';

import { useState } from 'react';
import { FileUpload, type FileUploadItem } from '@otbon/react';

export default function Demo() {
  const [items, setItems] = useState<FileUploadItem[]>([
    { id: '1', name: '사업자등록증.pdf', size: 204800 },
    { id: '2', name: '통장 사본.png', status: 'error', errorMessage: '10MB보다 커요' },
  ]);
  return (
    <div style={{ maxWidth: 420 }}>
      <FileUpload
        label="서류"
        variant="file"
        accept={['.pdf', 'image/*']}
        description="PDF나 사진, 10MB까지"
        items={items}
        onSelect={(files) => setItems((prev) => [...prev, ...files.map((f, i) => ({ id: `${Date.now()}-${i}`, name: f.name, size: f.size }))])}
        onRemove={(id) => setItems((prev) => prev.filter((x) => x.id !== id))}
      />
    </div>
  );
}
