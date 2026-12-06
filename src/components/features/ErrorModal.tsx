import React from 'react';
import { Modal, Button, Text } from '@mantine/core';
import { MdError } from 'react-icons/md';

interface ErrorModalProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  message: React.ReactNode;
}

const ErrorModal: React.FC<ErrorModalProps> = ({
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
      title={<span className="text-[15px] font-semibold text-[var(--text-strong)]">Error</span>}
      centered
    >
      <div className="text-center py-2">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <MdError size={28} className="text-red-600" />
          </div>
        </div>
        <Text fw={600} size="md" className="mb-1">{title}</Text>
        <Text size="sm" c="dimmed" className="mb-5">{message}</Text>
        <Button
          color="red"
          onClick={onClose}
          fullWidth
        >
          Close
        </Button>
      </div>
    </Modal>
  );
};

export default ErrorModal;







