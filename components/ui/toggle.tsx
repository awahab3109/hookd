'use client';

import { useState } from 'react';

interface ToggleProps {
  defaultOn?: boolean;
  onChange?: (on: boolean) => void;
}

export function Toggle({ defaultOn = true, onChange }: ToggleProps) {
  const [on, setOn] = useState(defaultOn);

  function handleClick() {
    const next = !on;
    setOn(next);
    onChange?.(next);
  }

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer relative flex-shrink-0"
      style={{
        width: 36,
        height: 20,
        background: on ? '#2E9E6B' : '#2A5A3E',
        borderRadius: 10,
        transition: 'background 0.2s',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 2,
          left: on ? 'auto' : 2,
          right: on ? 2 : 'auto',
          width: 16,
          height: 16,
          background: '#fff',
          borderRadius: '50%',
          transition: 'all 0.2s',
        }}
      />
    </div>
  );
}
