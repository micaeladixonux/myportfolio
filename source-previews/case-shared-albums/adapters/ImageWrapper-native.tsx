import SourcePhoto from './source-photo';
import { memo } from 'react';

import { Placements } from '@picsart/design-system/components/Tooltip';

import InteractionButtons from '@/components/InteractionButtons';
import { Emoji, IReaction } from '@/types/reactions';
import useStyles from '@/components/ImageWrapper/styles';
import { ImageFrame } from '@picsart/design-system/components/ImageFrame';
type Props = {
  className: string;
  src: string;
  alt: string;
  onClick: () => void;
  handleReactionChange: (emoji: Emoji) => void;
  handleCommentsOpen: () => void;
  reactionsPlacement?: Placements;
  activeEmoji?: Emoji;
  commentCount?: number;
  reactions?: IReaction[];
};

const ImageWrapper = ({
  className,
  src,
  alt,
  onClick,
  handleReactionChange,
  handleCommentsOpen,
  reactionsPlacement,
  activeEmoji,
  commentCount,
  reactions,
}: Props) => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <ImageFrame isInteractive={false}>
        <SourcePhoto src={src} alt={alt} className={className} onClick={onClick} />
      </ImageFrame>
      <InteractionButtons
        handleReactionChange={handleReactionChange}
        handleCommentsOpen={handleCommentsOpen}
        onImageClick={onClick}
        reactionsPlacement={reactionsPlacement}
        activeEmoji={activeEmoji}
        showCommentIcon={false}
        commentCount={commentCount}
        reactions={reactions}
      />
    </div>
  );
};

export default memo(ImageWrapper);
