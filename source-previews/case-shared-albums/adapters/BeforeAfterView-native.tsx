import classNames from 'classnames';

import { useTranslator } from '@picsart/rc/services/localization';
import { ButtonVariants } from '@picsart/design-system/components/Button';
import { ImageFrame } from '@picsart/design-system/components/ImageFrame';
import SourcePhoto from './source-photo';

import {
  ADD_TO_ALBUM,
  DELETE_POPUP,
  EDIT,
} from '@/components/BeforeAfterView/consts/content';
import {
  ACTIONS,
  ALBUM_VIEW_CUPID_CLICK,
  CUPID_EDITS,
  HAPTIC,
} from '@/constants/analytics';
import { downloadFile, downloadVideo } from '@/services/previewService';
import useGetAnalyticsParams from '@/hooks/useGetAnalyticsParams';
import VideoWrapper from '@/components/VideoWrapper/VideoWrapper';
import BottomSheetWrapper from '@/components/BottomSheetWrapper';
import useSuggestionActions from '@/hooks/useSuggestionActions';
import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import { ANIMATE_ME_FILTER_ID } from '@/constants/apis';
import ActionButtons from '@/components/ActionButtons';
import getDownloadTool from '@/utils/getDownloadTool';
import DeletePopup from '@/components/DeletePopup';
import { IAppStore, useAppStore } from '@/store';
import { SuggestionType } from '@/types/albums';
import useStyles from '@/components/BeforeAfterView/styles';

type Props = {
  isOpen: boolean;
  handleClose: () => void;
  onSaveComplete?: () => void;
};

const selector = (state: IAppStore) => ({
  beforeAfterPhoto: state.beforeAfterPhoto,
  selectedCupidEdit: state.selectedCupidEdit,
  isOwner: state.isOwner,
  remoteSettings: state.remoteSettings,
});

const BeforeAfterView = ({ isOpen, handleClose, onSaveComplete }: Props) => {
  const classes = useStyles();
  const translate = useTranslator();

  const { beforeAfterPhoto, selectedCupidEdit, remoteSettings } =
    useAppStore(selector);
  const { beforeImage, afterImage } = beforeAfterPhoto;
  const isAnimation = selectedCupidEdit?.type === SuggestionType.ANIMATION;
  const {
    handleSave,
    handleDislike,
    openInEditor,
    isMainLoading,
    isSecondaryLoading,
    showDislikeConfirm,
    confirmDislikeAiFilter,
    cancelDislikeAiFilter,
  } = useSuggestionActions({
    handleClose,
    onSaveComplete,
  });
  const { themeParams, ownerParams, invitationsParams, originParams } =
    useGetAnalyticsParams();

  const { before_after_title } =
    remoteSettings.shared_album_miniapp_config.bottom_sheet;

  const onClose = () => {
    sendAnalyticsEvent(ALBUM_VIEW_CUPID_CLICK, {
      action: ACTIONS.close,
      screen: CUPID_EDITS,
      ...themeParams,
      ...ownerParams,
      ...invitationsParams,
      ...originParams,
    });

    handleClose();
  };

  if (!beforeImage || !afterImage) return null;

  const handleDownload = () => {
    if (!afterImage.src) return;
    sendAnalyticsEvent(HAPTIC, {});

    if (isAnimation) {
      downloadVideo({
        url: afterImage.src,
        successMessage: translate('Video saved to device'),
        screen: CUPID_EDITS,
        tool: SuggestionType.ANIMATION,
        subTool: ANIMATE_ME_FILTER_ID,
      });

      return;
    }

    const { tool, subTool } = getDownloadTool({
      type: selectedCupidEdit?.type,
    });

    downloadFile({
      url: afterImage.src,
      successMessage: translate('Photo saved to device'),
      screen: CUPID_EDITS,
      tool,
      subTool,
    });
  };

  const primaryButton = {
    title: ADD_TO_ALBUM,
    onClick: handleSave,
    isLoading: isMainLoading,
  };

  const secondaryButton = isAnimation
    ? undefined
    : {
        title: EDIT,
        onClick: openInEditor,
        variant: ButtonVariants.Outline,
        isLoading: isSecondaryLoading,
        isDisabled: true,
      };

  const iconButton = {
    onClick: handleDownload,
    isDisabled: isMainLoading,
  };

  return (
    <>
      <BottomSheetWrapper
        isOpen={isOpen}
        headerTitle={before_after_title}
        handleClose={onClose}
        primaryButton={primaryButton}
        secondaryButton={secondaryButton}
        iconButton={iconButton}
        overlayExists
      >
        <ImageFrame
          className={classNames(classes.imageWrapper, {
            [classes.imageShrinking]: isMainLoading,
          })}
        >
          {isAnimation ? (
            <VideoWrapper
              src={afterImage.src}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <SourcePhoto src={afterImage.src} alt={translate(afterImage.alt ?? '')} />
          )}
          <ActionButtons
            primaryAction={() => handleSave(ACTIONS.like)}
            secondaryAction={handleDislike}
          />
        </ImageFrame>
      </BottomSheetWrapper>
      {showDislikeConfirm && (
        <DeletePopup
          title={DELETE_POPUP.title}
          message={DELETE_POPUP.description}
          onConfirm={confirmDislikeAiFilter}
          onClose={cancelDislikeAiFilter}
        />
      )}
    </>
  );
};

export default BeforeAfterView;
