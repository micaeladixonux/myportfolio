import { useState, useRef, useEffect } from 'react';

import { IconGenAI } from '@picsart/design-system/foundation/icons/IconGenAI';

import {
  DELETE_IMAGE_POPUP_TITLE,
  DELETE_IMAGE_POPUP_MESSAGE,
  REMOVE_TEMPLATE_POPUP_TITLE,
  REMOVE_TEMPLATE_POPUP_MESSAGE,
} from '@/components/Preview/consts/content';
import getPreviewTitle from '@/components/Preview/utils/getPreviewTitle';
import GeneratedFiltersCarousel from '@/components/Preview/components/GeneratedFiltersCarousel';
import useFilterActions from '@/components/Preview/hooks/useFilterActions';
import { ALBUM_VIEW_MEMORIES, MEMORY_PHOTO } from '@/constants/analytics';
import PreviewImage from '@/components/Preview/components/PreviewImage';
import Interactions from '@/components/Preview/components/Interactions';
import { resumeCards, suspendCards } from '@/utils/activeCardRegistry';
import useGetButtons from '@/components/Preview/hooks/useGetButtons';
import useGetAnalyticsParams from '@/hooks/useGetAnalyticsParams';
import BottomSheetWrapper from '@/components/BottomSheetWrapper';
import CommentsContainer from '@/components/CommentsContainer';
import Filters from '@/components/Preview/components/Filters';
import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import usePreviewActions from '@/hooks/usePreviewActions';
import getCurrentUser from '@/utils/getCurrentUser';
import usePreviewData from '@/hooks/usePreviewData';
import DeletePopup from '@/components/DeletePopup';
import { getAppStore, IAppStore, useAppStore } from '@/store';
import { SuggestionType } from '@/types/albums';
import { IImage } from '@/store/data';
import useStyles from '@/components/Preview/styles';

type Props = {
  isOpen: boolean;
  showComments: boolean;
  setPreviewImage: (image: IImage | null) => void;
  handleClose: () => void;
  handleDelete: (fileId: string) => void;
  setShowComments: (value: boolean) => void;
  onSaveComplete?: () => void;
};

const selector = (state: IAppStore) => ({
  selectedImage:
    state.albumContent.find((image) => image.id === state.selectedImageId) ||
    null,
  loadingImageId: state.loadingImageId,
  remoteSettings: state.remoteSettings,
  imageFilterStates: state.imageFilterStates,
  setSelectedFilterId: state.setSelectedFilterId,
});

const Preview = ({
  isOpen,
  showComments,
  setPreviewImage,
  handleClose,
  handleDelete,
  setShowComments,
  onSaveComplete,
}: Props) => {
  const classes = useStyles({ showComments });
  const isNewGenerated = useRef(false);
  const [showFilters, setShowFilters] = useState(getAppStore().portfolioScenario==='editing');
  const [showOriginal, setShowOriginal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const {
    selectedImage: image,
    loadingImageId,
    remoteSettings,
    imageFilterStates,
    setSelectedFilterId,
  } = useAppStore(selector);

  const { getInteractionParams } = useGetAnalyticsParams();

  const userId = String(getCurrentUser().id);
  const imageId = image?.id || '';

  const filterState = imageFilterStates[imageId];
  const selectedFilterId = filterState?.selectedFilterId ?? null;
  const isGeneratingFilter = filterState?.isGeneratingFilter ?? false;
  const generatedFilterUrls = filterState?.generatedFilterUrls ?? {};
  const generatedFilterItems = filterState?.generatedFilterItems ?? [];
  const activeFilterIndex = filterState?.activeFilterIndex ?? 0;
  const animationVideoUrl = filterState?.animationVideoUrl ?? null;
  const isGeneratingAnimation = filterState?.isGeneratingAnimation ?? false;

  const { preview_title } =
    remoteSettings.shared_album_miniapp_config.bottom_sheet;

  // TODO: this is temporary, should be removed when AI filter is released for all users
  const hasAiFilters = Boolean(
    remoteSettings.shared_album_miniapp_config.ai_filters
  );

  const filters =
    remoteSettings.shared_album_miniapp_config.ai_filters?.paid ?? [];

  const {
    albumId,
    ownerId,
    ownerPhoto,
    creatorPhoto,
    reactions,
    comments,
    sharedWith,
    activeEmoji,
  } = usePreviewData({ userId, isOpen, image });

  const {
    handleEdit,
    deleteFile,
    onClose,
    handleSave,
    handleSaveAndEdit,
    downloadAnimationFromPreview,
    downloadImage,
    isSaving,
  } = usePreviewActions({
    image,
    handleDelete,
    handleClose,
    setPreviewImage,
  });

  const confirmDelete = () => setShowDeleteConfirm(true);

  const isVideoUrl = image?.url?.includes('.mp4');
  const isVideoItem =
    image?.generationType === SuggestionType.ANIMATION ||
    image?.generationType === SuggestionType.STORY_MAKER ||
    Boolean(isVideoUrl);
  const isTemplateItem =
    image?.generationType === SuggestionType.TEMPLATE &&
    Boolean(image?.templateId);

  const { themeParams, ownerParams, invitationsParams } =
    useGetAnalyticsParams();

  const showFiltersCarousel =
    hasAiFilters &&
    !isVideoItem &&
    image?.generationType !== SuggestionType.TEMPLATE;

  const save = async () => {
    await handleSave();
    setShowFilters(false);
    setShowOriginal(false);
    onSaveComplete?.();
  };

  const { primaryButton, secondaryButton, iconButton } = useGetButtons({
    showFilters,
    selectedFilterId,
    generatedFilterUrls,
    activeFilterIndex,
    isGeneratingFilter,
    isGeneratingAnimation,
    animationVideoUrl,
    isSaving,
    hasAiFilters: showFiltersCarousel,
    hasGeneratedFilters:
      generatedFilterItems.length > 0 || Boolean(animationVideoUrl),
    showOriginal,
    albumId,
    imageId,
    themeParams,
    ownerParams,
    invitationsParams,
    getInteractionParams,
    handleSave: save,
    handleEdit,
    handleSaveAndEdit,
    handleDownloadAnimationFromPreview: downloadAnimationFromPreview,
    handleDownloadImage: downloadImage,
    deleteFile: confirmDelete,
    setShowFilters,
    isVideoItem: Boolean(isVideoItem),
    isImageCreator: ownerId === userId,
    isTemplateItem,
  });

  const { handleRemoveGeneratedFilter, handleRemoveAnimation } =
    useFilterActions({
      imageId,
      generatedFilterItems,
      setSelectedFilterId,
      setShowFilters,
      setShowOriginal,
    });

  const hideComments = () => {
    setShowComments(false);
    sendAnalyticsEvent(ALBUM_VIEW_MEMORIES, {
      album_id: albumId,
      photo_id: image?.id || '',
      screen: MEMORY_PHOTO,
      ...themeParams,
      ...ownerParams,
      ...invitationsParams,
      ...getInteractionParams(image?.id || ''),
    });
  };

  const handleBackToPreview = () => {
    if (isGeneratingFilter || isGeneratingAnimation) return;

    setSelectedFilterId(imageId, null);
    setShowFilters(false);
    setShowOriginal(false);
  };

  useEffect(() => {
    setShowFilters(getAppStore().portfolioScenario==='editing');
    setShowOriginal(false);
    setShowDeleteConfirm(false);
  }, [imageId]);

  useEffect(() => {
    if (!isOpen) return;
    suspendCards();
    return () => {
      resumeCards();
    };
  }, [isOpen]);

  return (
    <BottomSheetWrapper
      isOpen={isOpen}
      handleClose={onClose}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      iconButton={iconButton}
      hideFooter={showComments}
      snapPoints={[isTemplateItem ? 560 : 635]}
      headerTitle={getPreviewTitle({
        showFilters,
        isTemplateItem,
        isVideoItem: Boolean(isVideoItem),
        defaultTitle: preview_title,
      })}
      overlayExists
      CustomIcon={showFilters ? IconGenAI : undefined}
      onTitleIconClick={showFilters ? handleBackToPreview : undefined}
    >
      <div className={classes.root}>
        {showFilters &&
        (generatedFilterItems.length > 0 || animationVideoUrl) ? (
          <GeneratedFiltersCarousel
            selectedImage={image!}
            selectedFilterId={selectedFilterId}
            items={generatedFilterItems}
            filtersConfig={filters}
            isFilterGenerating={isGeneratingFilter || isGeneratingAnimation}
            onDelete={handleRemoveGeneratedFilter}
            isNewGenerated={isNewGenerated}
            animationVideoUrl={animationVideoUrl}
            onDeleteAnimation={handleRemoveAnimation}
            singleButton={!secondaryButton}
          />
        ) : (
          <PreviewImage
            image={image}
            isFiltersOpen={showFilters}
            hasGeneratedFilters={
              generatedFilterItems.length > 0 || Boolean(animationVideoUrl)
            }
            isLoading={image?.id === loadingImageId}
            isFilterGenerating={isGeneratingFilter || isGeneratingAnimation}
            ownerPhoto={creatorPhoto}
            compact={
              showComments && (comments[image?.id || '']?.length ?? 0) > 0
            }
            overrideUrl={
              // show filtered image only when in filter mode, a filter is selected, and not toggled to original
              showFilters && selectedFilterId && !showOriginal
                ? generatedFilterUrls[selectedFilterId]
                : undefined
            }
            isShowingOriginal={showOriginal}
            isVideo={isVideoItem}
            isShrinking={isSaving}
          />
        )}
        {showFilters && hasAiFilters && image?.url ? (
          <Filters
            imageUrl={image.url}
            imageId={imageId}
            isNewGenerated={isNewGenerated}
            isPreviewOpen={isOpen}
          />
        ) : (
          <>
            <Interactions
              ownerId={ownerId}
              image={image}
              reactions={reactions}
              comments={comments}
              sharedWith={sharedWith}
              ownerPhoto={ownerPhoto}
              activeEmoji={activeEmoji}
              showComments={showComments}
              setShowComments={setShowComments}
            />
            <div className={classes.commentsWrapper}>
              {showComments && (
                <CommentsContainer
                  ownerId={image?.ownerId || ''}
                  fileId={image?.id || ''}
                  hideComments={hideComments}
                />
              )}
            </div>
          </>
        )}
      </div>
      {showDeleteConfirm && (
        <DeletePopup
          title={
            isTemplateItem
              ? REMOVE_TEMPLATE_POPUP_TITLE
              : DELETE_IMAGE_POPUP_TITLE
          }
          message={
            isTemplateItem
              ? REMOVE_TEMPLATE_POPUP_MESSAGE
              : DELETE_IMAGE_POPUP_MESSAGE
          }
          onConfirm={() => {
            deleteFile();
            setShowDeleteConfirm(false);
          }}
          onClose={() => setShowDeleteConfirm(false)}
        />
      )}
    </BottomSheetWrapper>
  );
};

export default Preview;
