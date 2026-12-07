import { useCallback, useEffect, useRef, useState } from 'react';

import BeforeAfterView from '@/components/BeforeAfterView/BeforeAfterView';
import OurMemories from '@/components/Body/components/OurMemories';
import CupidEdits from '@/components/Body/components/CupidEdits';
import CupidAnimation from '@/components/CupidAnimation';
import Preview from '@/components/Preview';
import useOnboardingAnimation from '@/hooks/useOnboardingAnimation';
import { deleteFile, getFile } from '@/services/albumService';
import updateToLatestCover from '@/utils/updateToLatestCover';
import { getAppStore, IAppStore, useAppStore } from '@/store';
import UploadChooser from '@/components/UploadChooser';
import Notification from '@/components/Notification';
import convertToImage from '@/utils/convertToImage';
import EditName from '@/components/EditName';
import { getContext } from '@/context';
import { IImage } from '@/store/data';
import useStyles from '@/components/Body/components/HomeScreen/styles';

const selector = (state: IAppStore) => ({
  showAnimation: state.showAnimation,
  isEditNameOpen: state.isEditNameOpen,
  isUploadChooserOpen: state.isUploadChooserOpen,
  isPreviewOpen: state.isPreviewOpen,
  setPreviewOpen: state.setPreviewOpen,
  setLoadingImageId: state.setLoadingImageId,
  setSelectedImageId: state.setSelectedImageId,
});

const HomeScreen = () => {
  const classes = useStyles();
  const [isBeforeAfterOpen, setIsBeforeAfterOpen] = useState(false);
  const [showComments, setShowComments] = useState(getAppStore().portfolioScenario==='comments');
  const scrollToFirstItemRef = useRef<(() => void) | null>(null);
  const {
    showAnimation,
    isEditNameOpen,
    isUploadChooserOpen,
    isPreviewOpen,
    setPreviewOpen,
    setLoadingImageId,
    setSelectedImageId,
  } = useAppStore(selector);

  const handleSetPreviewImage = useCallback(
    (image: IImage | null) => {
      setSelectedImageId(image?.id || '');
    },
    [setSelectedImageId]
  );

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    setShowComments(false);
  }, [setPreviewOpen, setShowComments]);

  const handleOpenComments = useCallback(() => {
    setShowComments(true);
  }, []);

  const closeBeforeAfter = useCallback(() => {
    setIsBeforeAfterOpen(false);
  }, []);

  const handleDelete = useCallback((fileId: string) => {
    const { albumContent, setAlbumContent, ownerId, albumId } = getAppStore();

    deleteFile(fileId);
    setPreviewOpen(false);

    const filtered = albumContent.filter((image) => fileId !== image.id);

    setAlbumContent(filtered);
    updateToLatestCover({
      albumContent: filtered,
      albumOwnerId: ownerId!,
      albumId: albumId!,
    });
  }, [setPreviewOpen]);

  useOnboardingAnimation();

  useEffect(() => {
    const unsubscribe = getContext().handlers.onResume(async () => {
      setTimeout(async () => {
        const { selectedImageId, albumContent, setAlbumContent } =
          getAppStore();

        if (!selectedImageId) return;

        const file = await getFile(selectedImageId);
        if (file.response) {
          const [updatedImage] = convertToImage([file.response]);

          setAlbumContent(
            albumContent.map((image) =>
              image.id === updatedImage.id ? updatedImage : image
            )
          );

          setLoadingImageId('');
        }
      }, 1500);
    });

    return () => unsubscribe();
  }, [setLoadingImageId]);

  return (
    <div className={classes.root}>
      <OurMemories
        setPreviewImage={handleSetPreviewImage}
        onCommentsOpen={handleOpenComments}
        scrollToFirstItemRef={scrollToFirstItemRef}
      />
      <CupidEdits setIsBeforeAfterOpen={setIsBeforeAfterOpen} />
      {isPreviewOpen && <Preview
        isOpen={isPreviewOpen}
        showComments={showComments}
        setPreviewImage={handleSetPreviewImage}
        handleClose={closePreview}
        handleDelete={handleDelete}
        setShowComments={setShowComments}
        onSaveComplete={() => scrollToFirstItemRef.current?.()}
      />} 
      {isBeforeAfterOpen && <BeforeAfterView
        isOpen={isBeforeAfterOpen}
        handleClose={closeBeforeAfter}
        onSaveComplete={() => scrollToFirstItemRef.current?.()}
      />}
      <Notification />
      {isEditNameOpen && <EditName />}
      {isUploadChooserOpen && <UploadChooser />}
      {showAnimation && <CupidAnimation />}
    </div>
  );
};

export default HomeScreen;
