'use client';

import { cn } from '@/lib/utils';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidth?: string;
}

export function Modal({ open, onClose, title, children, maxWidth = '520px' }: ModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/72 z-[100] flex items-center justify-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-[#0f4535] border border-[rgba(46,158,107,.30)] rounded-[12px] p-5 w-[92%] max-h-[90vh] overflow-y-auto modal-in"
        style={{ maxWidth }}
      >
        {title && (
          <div className="flex items-center justify-between mb-4">
            <div className="text-[15px] font-bold">{title}</div>
            <button
              onClick={onClose}
              className="bg-transparent border-none text-[#7A9488] cursor-pointer text-[16px] hover:text-[#EFF7F2] transition-colors"
            >
              ✕
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

interface ModalActionsProps {
  children: React.ReactNode;
  className?: string;
}

export function ModalActions({ children, className }: ModalActionsProps) {
  return (
    <div className={cn('flex gap-2 justify-end mt-1', className)}>
      {children}
    </div>
  );
}
