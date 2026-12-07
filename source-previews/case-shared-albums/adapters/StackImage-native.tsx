import SourcePhoto from './source-photo';
import { memo } from 'react';

import { IconCamera } from '@picsart/design-system/foundation/icons/IconCamera';
import { Skeleton } from '@picsart/design-system/components/Skeleton';
import {
  Button,
  ButtonSizeSM,
  ButtonSkinAbsoluteWhite,
} from '@picsart/design-system/components/Button';

import checkIsVideo from '@/utils/checkIsVideo';
import { getAppStore } from '@/store';
import useStyles from '@/components/AlbumCover/components/StackImage/styles';

type Props = {
  src: string;
  posterUrl?: string;
  alt: string;
  index: number;
  isShuffled: boolean;
  isLanding?: boolean;
  isLoading?: boolean;
  showUploadIcon?: boolean;
  shouldAnimate?: boolean;
  isCycling?: boolean;
  enableAnimation?: boolean;
};

const StackImage = ({
  src,
  posterUrl,
  alt,
  index,
  showUploadIcon,
  isShuffled,
  isLanding = false,
  isLoading,
  shouldAnimate = false,
  isCycling = false,
  enableAnimation = true,
}: Props) => {
  const classes = useStyles({
    index,
    isShuffled,
    isLanding,
    shouldAnimate,
    isCycling,
    enableAnimation,
  });
  const showSkeleton = checkIsVideo(src) && !posterUrl;

  const handleUpload = () => {
    const { setIsUploadChooserOpen } = getAppStore();
    setIsUploadChooserOpen(true);
  };

  return (
    <div className={classes.root}>
      {isLoading || showSkeleton ? (
        <Skeleton className={classes.image} />
      ) : (
        <SourcePhoto
          src={checkIsVideo(src) ? posterUrl : src}
          alt={alt}
          className={classes.image}
        />
      )}
      {showUploadIcon && !isLoading && (
        <Button
          className={classes.uploadIcon}
          centerIcon={IconCamera}
          skin={ButtonSkinAbsoluteWhite}
          size={ButtonSizeSM}
          onClick={handleUpload}
        />
      )}
    </div>
  );
};

export default memo(StackImage);
