import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ImageAcquisitionService, type ImageAcquisitionOptions } from '../capture-core/services/ImageAcquisitionService';

/** Loaded on the first camera request: this component is on every page, the camera code is not needed there. */
const SharedCameraModal = lazy(() => import('./SharedCameraModal').then((m) => ({ default: m.SharedCameraModal })));

export const GlobalCameraModal: React.FC = () => {
  const [request, setRequest] = useState<{ options: ImageAcquisitionOptions; resolve: (file: File | null) => void } | null>(null);

  useEffect(() => {
    const handler = (params: { options: ImageAcquisitionOptions; resolve: (file: File | null) => void }) => {
      setRequest(params);
    };

    ImageAcquisitionService.onCameraRequest(handler);
    return () => {
      ImageAcquisitionService.offCameraRequest(handler);
    };
  }, []);

  if (!request) return null;

  const handlePhotoTaken = (file: File) => {
    request.resolve(file);
    setRequest(null);
  };

  const handleClose = () => {
    request.resolve(null);
    setRequest(null);
  };

  return (
    <Suspense>
      <SharedCameraModal
        isOpen={true}
        onPhotoTaken={handlePhotoTaken}
        onClose={handleClose}
      />
    </Suspense>
  );
};
