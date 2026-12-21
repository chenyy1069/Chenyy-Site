import React, { useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface LayerProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

// A native dialog keeps focus and Escape on the top sheet, including nested QR codes.
export function Layer({ title, onClose, children }: LayerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      className="layer"
      ref={ref}
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}

interface PanelProps extends LayerProps {
  zh: string;
  footer?: string;
  wide?: boolean;
}

export function Panel({ title, zh, footer, wide, onClose, children }: PanelProps) {
  return (
    <Layer title={title + ' ' + zh} onClose={onClose}>
      <div className={wide ? 'panel panel-wide' : 'panel'}>
        <header className="panel-head">
          <h2><span lang="en">{title}</span> <small>{zh}</small></h2>
          <button className="round-btn" onClick={onClose} aria-label="关闭">
            <X size={19} strokeWidth={1.6} />
          </button>
        </header>
        <div className="panel-body">{children}</div>
        {footer && <footer className="panel-foot">{footer}</footer>}
      </div>
    </Layer>
  );
}
