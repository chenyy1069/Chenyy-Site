import React from 'react';
import { ArrowRight, Wallet, Smartphone, CreditCard, LucideIcon } from 'lucide-react';
import { Panel } from './Panel';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCrypto: () => void;
  onShowImage: (url: string) => void;
}

const Method = ({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void }) => (
  <button className="method" onClick={onClick}>
    <span className="row-icon">
      <Icon size={17} strokeWidth={1.5} />
    </span>
    <span className="method-label">{label}</span>
    <span className="card-arrow" aria-hidden="true">
      <ArrowRight size={20} strokeWidth={1.6} />
    </span>
  </button>
);

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose, onOpenCrypto, onShowImage }) => {
  if (!isOpen) return null;

  return (
    <Panel title="Donate" zh="打赏" onClose={onClose}>
      <Method icon={Smartphone} label="Alipay" onClick={() => onShowImage('https://res.chenyy.cc/alipay.jpg')} />
      <Method icon={CreditCard} label="WeChat Pay" onClick={() => onShowImage('https://res.chenyy.cc/wechatpay.jpg')} />
      <Method icon={Wallet} label="Crypto" onClick={onOpenCrypto} />
    </Panel>
  );
};
