import React from 'react';
import { Modal, Button, Text } from '@mantine/core';
import { MdCheckCircle } from 'react-icons/md';

interface SuccessModalProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  message: React.ReactNode;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  opened,
  onClose,
  title,
  message
}) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      radius="md"
      title={<span className="text-[15px] font-semibold text-[var(--text-strong)]">Success</span>}
      centered
    >
      <div className="text-center py-2">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <MdCheckCircle size={28} className="text-green-600" />
          </div>
        </div>
        <Text fw={600} size="md" className="mb-1">{title}</Text>
        <Text size="sm" c="dimmed" className="mb-5">{message}</Text>
        <Button
          color="#16a34a"
          onClick={onClose}
          fullWidth
        >
          Close
        </Button>
      </div>
    </Modal>
  );
};

export default SuccessModal;







