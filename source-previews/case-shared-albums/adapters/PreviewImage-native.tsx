import SourcePhoto from './source-photo';
import { useMemo, useRef } from 'react';
import classNames from 'classnames';

import { Skeleton } from '@picsart/design-system/components/Skeleton';
import { Avatar } from '@picsart/design-system/components/Avatar';

import TemplatePreviewCard from '@/components/Body/components/CupidEdits/components/TemplatePreviewCard';
import FilterOverlay from '@/components/Preview/components/FilterOverlay';
import VideoWrapper from '@/components/VideoWrapper/VideoWrapper';
import VideoControls from '@/components/VideoControls';
import getUserPhotos from '@/utils/getUserPhotos';
import { SuggestionType } from '@/types/albums';
import { useAppStore } from '@/store';
import { IImage } from '@/store/data';
import useStyles from '@/components/Preview/components/PreviewImage/styles';

type Props = {
  image: IImage | null;
  ownerPhoto: string;
  isFiltersOpen: boolean;
  hasGeneratedFilters?: boolean;
  isLoading?: boolean;
  isFilterGenerating?: boolean;
  compact?: boolean;
  overrideUrl?: string | null;
  isShowingOriginal?: boolean;
  isVideo?: boolean;
  isShrinking?: boolean;
};

const PreviewImage = ({
  image,
  ownerPhoto,
  isFiltersOpen,
  hasGeneratedFilters = false,
  isLoading,
  isFilterGenerating = false,
  compact = false,
  overrideUrl,
  isShowingOriginal = false,
  isVideo = false,
  isShrinking = false,
}: Props) => {
  const classes = useStyles({
    compact,
    isFiltersOpen: Boolean(isFiltersOpen),
    hasGeneratedFilters,
    isShowingOriginal,
  });
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const displayUrl = overrideUrl || image?.url;

  const isTemplateItem =
    image?.generationType === SuggestionType.TEMPLATE &&
    Boolean(image?.templateId) &&
    !overrideUrl;

  const albumContent = useAppStore((state) => state.albumContent);
  const templateImages = useMemo(
    () => getUserPhotos(albumContent),
    [albumContent]
  );

  return (
    <div className={classNames(classes.root, isShrinking && classes.shrinking)}>
      {isTemplateItem && image?.templateId ? (
        <div className={classes.templateContainer}>
          <TemplatePreviewCard
            templateId={image.templateId}
            images={templateImages}
            fillParent
          />
        </div>
      ) : displayUrl && !isLoading ? (
        <>
          {isVideo ? (
            <div key={displayUrl} className={classes.videoContainer}>
              <VideoWrapper
                ref={videoRef}
                src={displayUrl}
                className={classes.video}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
              <VideoControls videoRef={videoRef} />
            </div>
          ) : (
            <SourcePhoto className={classes.image} src={displayUrl} alt="preview" />
          )}
          {isFilterGenerating && <FilterOverlay />}
        </>
      ) : (
        <Skeleton className={classes.skeleton} />
      )}
      {!isFiltersOpen && (
        <Avatar
          className={classes.ownerAvatar}
          {...(ownerPhoto && { imageSrc: ownerPhoto })}
          size={40}
        />
      )}
    </div>
  );
};

export default PreviewImage;
