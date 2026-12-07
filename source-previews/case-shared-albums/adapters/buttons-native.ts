import {
  ButtonSkinStatusError,
  ButtonVariants,
} from '@picsart/design-system/components/Button';

import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import { ANIMATE_ME_FILTER_ID } from '@/constants/apis';
import { SuggestionType } from '@/types/albums';
import {
  ADD_TO_ALBUM,
  DELETE,
  DELETE_VIDEO,
  DOWNLOAD,
  EDIT,
  GO_TO_EDITOR,
  REMOVE_TEMPLATE,
} from '@/components/Preview/consts/content';
import { IFooterIconButton } from '@/components/BottomSheetWrapper/types';
import { ALBUM_VIEW_MEMORIES, EDIT_TOOLS } from '@/constants/analytics';

type Props = {
  showFilters: boolean;
  selectedFilterId: string | null;
  generatedFilterUrls: Record<string, string>;
  activeFilterIndex: number;
  isGeneratingFilter: boolean;
  isGeneratingAnimation: boolean;
  animationVideoUrl: string | null;
  isSaving: boolean;
  hasAiFilters: boolean;
  hasGeneratedFilters: boolean;
  showOriginal: boolean;
  imageId: string;
  albumId: string | null;
  themeParams: Record<string, string>;
  ownerParams: {
    status: string;
    owner_id: string;
    invitations_accepted: number;
  };
  invitationsParams: {
    invitations_sent: number;
    contributors: number;
  };
  getInteractionParams: (imageId: string) => Record<string, number>;
  handleSave: () => void;
  handleEdit: () => void;
  handleSaveAndEdit: () => void;
  handleDownloadAnimationFromPreview: () => void;
  handleDownloadImage: () => void;
  deleteFile: () => void;
  setShowFilters: (showFilters: boolean) => void;
  isVideoItem: boolean;
  isImageCreator: boolean;
  isTemplateItem?: boolean;
};

const useGetButtons = ({
  showFilters,
  selectedFilterId,
  generatedFilterUrls,
  activeFilterIndex,
  isGeneratingFilter,
  isGeneratingAnimation,
  animationVideoUrl,
  isSaving,
  hasAiFilters,
  hasGeneratedFilters,
  showOriginal,
  albumId,
  imageId,
  themeParams,
  ownerParams,
  invitationsParams,
  getInteractionParams,
  handleSave,
  handleEdit,
  handleSaveAndEdit,
  handleDownloadAnimationFromPreview,
  handleDownloadImage,
  deleteFile,
  setShowFilters,
  isVideoItem,
  isImageCreator,
  isTemplateItem = false,
}: Props) => {
  const isAnimationSelected = selectedFilterId === ANIMATE_ME_FILTER_ID;
  const hasGeneratedFilter = isAnimationSelected
    ? Boolean(animationVideoUrl)
    : Boolean(selectedFilterId && generatedFilterUrls[selectedFilterId]);
  const isShowingOriginal = activeFilterIndex === 0;
  const isGenerating = isGeneratingFilter || isGeneratingAnimation;

  // State 1: Filters shown, nothing generated yet — no change
  if (showFilters && !hasGeneratedFilters) {
    return {
      primaryButton: {
        title: GO_TO_EDITOR,
        onClick: handleEdit,
        isDisabled: true,
      },
      secondaryButton: undefined,
      iconButton: undefined,
    };
  }

  const handleShowFilters = () => {
    setShowFilters(true);

    sendAnalyticsEvent(ALBUM_VIEW_MEMORIES, {
      album_id: albumId,
      photo_id: imageId,
      screen: EDIT_TOOLS,
      tool: SuggestionType.AI_FILTER,
      ...themeParams,
      ...ownerParams,
      ...invitationsParams,
      ...getInteractionParams(imageId),
    });
  };

  const downloadIconButton: IFooterIconButton = {
    onClick: handleDownloadImage,
    isDisabled: isSaving,
  };

  // State 2: Filters shown, filters generated
  if (showFilters) {
    const primaryButton = {
      title: ADD_TO_ALBUM,
      onClick: handleSave,
      isDisabled:
        showOriginal ||
        isShowingOriginal ||
        !hasGeneratedFilter ||
        isGenerating ||
        isSaving,
      isLoading: isSaving,
    };

    // Animation: no secondary, just "Add to album" + download icon
    // Regular filter: secondary "Go to editor"
    const secondaryButton = isAnimationSelected && hasGeneratedFilter
      ? undefined
      : {
          title: GO_TO_EDITOR,
          onClick:
            showOriginal || !hasGeneratedFilter
              ? handleEdit
              : handleSaveAndEdit,
          variant: ButtonVariants.Outline,
          isDisabled: true,
        };

    return { primaryButton, secondaryButton, iconButton: downloadIconButton };
  }

  if (isTemplateItem) {
    return {
      primaryButton: undefined,
      secondaryButton: {
        title: REMOVE_TEMPLATE,
        variant: ButtonVariants.Outline,
        skin: ButtonSkinStatusError,
        onClick: deleteFile,
        isDisabled: !isImageCreator,
      },
      iconButton: undefined,
    };
  }

  if (isVideoItem) {
    return {
      primaryButton: {
        title: DOWNLOAD,
        onClick: handleDownloadAnimationFromPreview,
      },
      secondaryButton: {
        title: DELETE_VIDEO,
        variant: ButtonVariants.Outline,
        skin: ButtonSkinStatusError,
        onClick: deleteFile,
        isDisabled: !isImageCreator,
      },
      iconButton: undefined,
    };
  }

  // State 4: No filters, regular image — "Edit photo" + download icon
  return {
    primaryButton: {
      title: EDIT,
      onClick: hasAiFilters ? handleShowFilters : handleEdit,
    },
    secondaryButton: {
      title: DELETE,
      variant: ButtonVariants.Outline,
      skin: ButtonSkinStatusError,
      onClick: deleteFile,
      isDisabled: !isImageCreator,
    },
    iconButton: {
      onClick: handleDownloadImage,
    },
  };
};

export default useGetButtons;
