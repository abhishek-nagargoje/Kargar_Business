import { Modal } from '@/components/ui/Modal';
import { ReviewSubmissionForm } from './ReviewSubmissionForm';

/** "Write a Review" dialog, in its own chunk with the form, upload and animation code. */
export default function ReviewFormModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="2xl" label="Write a review" className="!p-0 overflow-hidden">
      <div className="bg-(--surface-primary) p-2 sm:p-4">
        <ReviewSubmissionForm />
      </div>
    </Modal>
  );
}
