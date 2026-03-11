// 手动创建 src/TestButton.tsx
import React from 'react';

export function TestButton() {
  // 故意违反规则：使用 var
  const message = 'test';

  // 故意违反规则：console.log
  console.log(message);

  return <button>{message}</button>;
}
