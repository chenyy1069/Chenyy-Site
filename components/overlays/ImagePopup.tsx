import React from 'react';
import { X } from 'lucide-react';
import { Layer } from '../modals/Panel';

interface ImagePopupProps {
  imageUrl: string | null;
  onClose: () => void;
}

export const ImagePopup: React.FC<ImagePopupProps> = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;

  return (
    <Layer title="扫码打赏" onClose={onClose}>
      <figure className="qr">
        <button className="round-btn qr-close" onClick={onClose} aria-label="关闭">
          <X size={19} strokeWidth={1.6} />
        </button>
        <img src={imageUrl} alt="收款二维码" />
        <figcaption>扫码打赏 · Scan to donate</figcaption>
      </figure>
    </Layer>
  );
};
