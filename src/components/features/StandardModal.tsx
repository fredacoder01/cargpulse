import React from 'react';
import { Modal } from '@mantine/core';

interface StandardModalProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: string;
}

const StandardModal: React.FC<StandardModalProps> = ({
  opened,
  onClose,
  title,
  children,
  size = "lg"
}) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      radius="md"
      title={<span className="text-[15px] font-semibold text-[var(--text-strong)]">{title}</span>}
      size={size as any}
      centered
    >
      {children}
    </Modal>
  );
};

export default StandardModal;







