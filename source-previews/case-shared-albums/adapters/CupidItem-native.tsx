import SourcePhoto from './source-photo';
import { memo, useState } from 'react';

import { Skeleton } from '@picsart/design-system/components/Skeleton';

import useVideoPlay from '@/components/MemoryVideo/hooks/useVideoPlay';
import VideoWrapper from '@/components/VideoWrapper/VideoWrapper';
import { SuggestionType } from '@/types/albums';
import checkIsVideo from '@/utils/checkIsVideo';
import { ICupidEdit } from '@/store/data';
import useStyles from '@/components/Body/components/CupidItem/styles';

type Props = {
  cupidEdit: ICupidEdit;
  index: number;
  alt: string;
  onClick: (cupidEdit: ICupidEdit, index: number) => void;
  ariaLabel?: string;
};

const CupidItem = ({
  cupidEdit,
  index,
  alt,
  onClick,
  ariaLabel,
}: Props) => {
  const isVideo =
    cupidEdit.type === SuggestionType.ANIMATION || checkIsVideo(cupidEdit.url);
  const [isLoading, setIsLoading] = useState(!isVideo && !cupidEdit.url.includes('albums-'));
  const classes = useStyles({ isLoading });
  const { videoRef } = useVideoPlay();

  return (
    <div
      className={classes.root}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => { if(event.key === 'Enter' || event.key === ' '){event.preventDefault();onClick(cupidEdit,index)} }}
      data-gallery-item={ariaLabel}
      aria-label={cupidEdit.sourceExample ? ['All about me example','Retro Dance example','Cake Cutie example','Master Cake example','Bday Glow example'][Number(cupidEdit.id.split('-').at(-1))] || 'Open suggested edit' : `Open memory ${index + 1}`}
      onClick={() => onClick(cupidEdit, index)}
    >
      {isLoading && <Skeleton className={classes.skeleton} />}
      {isVideo ? (
        <VideoWrapper
          ref={videoRef}
          src={cupidEdit.url}
          loop
          muted
          playsInline
          autoPlay
          className={classes.suggestionItem}
          preload="none"
        />
      ) : (
        <SourcePhoto
          className={classes.suggestionItem}
          src={cupidEdit.url}
          alt={alt}
          onLoad={() => setIsLoading(false)}
        />
      )}
    </div>
  );
};

export default memo(CupidItem);
