import { useEffect, useState } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { IconFaceTool } from '@picsart/design-system/foundation/icons/IconFaceTool';
import { NegativeColors } from '@picsart/design-system/foundation/negativeColors';
import {
  TypographyT3,
  TypographyT4,
} from '@picsart/design-system/foundation/typography';
import { IconEditOutline } from '@picsart/design-system/foundation/icons/IconEditOutline';
import { IconSendOutline } from '@picsart/design-system/foundation/icons/IconSendOutline';
import { IconDelete } from '@picsart/design-system/foundation/icons/IconDelete';
import { Button, ButtonSizeSM } from '@picsart/design-system/components/Button';
import { TextColors } from '@picsart/design-system/foundation/textColors';
import { Placements } from '@picsart/design-system/components/Tooltip';
import { FontWeights } from '@picsart/design-system/foundation/fonts';
import { Divider } from '@picsart/design-system/components/Divider';
import { Skeleton } from '@picsart/design-system/components/Skeleton';
import { Avatar } from '@picsart/design-system/components/Avatar';
import { Text } from '@picsart/design-system/components/Text';
import {
  TextArea,
  TextAreaStatuses,
} from '@picsart/design-system/components/TextArea';

import { handleCommentReactionChange } from '@/services/reactionService';
import { getAppStore, IAppStore, useAppStore } from '@/store';
import getRelativeTime from '@/utils/getRelativeTime';
import { getUserData } from '@/services/userService';
import getCurrentUser from '@/utils/getCurrentUser';
import { ButtonSkins } from '@/constants/skins';
import { REACTIONS } from '@/constants/reactions';
import Reactions from '@/components/Reactions';
import useCommentEdit from './comment-edit-native';
import { IComment } from '@/types/comments';
import { Emoji } from '@/types/reactions';
import useStyles from '@/components/CommentsContainer/components/Comment/styles';

type FetchedUser = {
  photo?: string;
  name?: string;
};

type Props = {
  comment: IComment | null;
  ownedByUser: boolean;
  onDelete?: (commentId: string) => void;
  hideActions?: boolean;
  onEditingChange?: (isEditing: boolean) => void;
};

const selector = (state: IAppStore) => ({
  commentReactions: state.commentReactions,
  remoteSettings: state.remoteSettings,
});

const Comment = ({
  comment,
  ownedByUser,
  onDelete,
  hideActions,
  onEditingChange,
}: Props) => {
  const translate = useTranslator();
  const classes = useStyles();
  const [isReactionsOpen, setIsReactionsOpen] = useState(false);
  const [fetchedUser, setFetchedUser] = useState<FetchedUser | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const { commentReactions, remoteSettings } = useAppStore(selector);
  const { button_skin } = remoteSettings.shared_album_miniapp_config;
  const { sharedWith, ownerPhoto, ownerName, ownerId, currentUser } =
    getAppStore();

  const {
    isEditing,
    editText,
    editRestricted,
    editContainerRef,
    handleEdit,
    handleEditSave,
    handleEditChange,
  } = useCommentEdit({ comment, onEditingChange });

  const isAlbumOwner = comment?.userId === ownerId;
  const sharedUser = sharedWith.find((user) => user.id === comment?.userId);
  const isCurrentUser = comment?.userId === String(currentUser.id);

  const avatarSrc = isAlbumOwner
    ? ownerPhoto
    : sharedUser?.photo ||
      (isCurrentUser ? currentUser.photo : fetchedUser?.photo);
  const username = isAlbumOwner
    ? ownerName
    : sharedUser?.username ||
      (isCurrentUser
        ? currentUser.username || currentUser.name
        : fetchedUser?.name);

  const userId = String(getCurrentUser().id);
  const commentId = comment?._id;
  const userReaction = commentId
    ? commentReactions[commentId]?.find((r) => r.userId === userId)
    : undefined;

  const UserReactionIcon =
    userReaction && REACTIONS.find((r) => r.id === userReaction.emoji)?.emoji;

  const isUnknownUser = !isAlbumOwner && !sharedUser && !isCurrentUser;

  useEffect(() => {
    if (isUnknownUser && comment?.userId) {
      setIsLoadingUser(true);
      getUserData(comment.userId)
        .then((data) => {
          setFetchedUser({
            photo: data.photo,
            name: data.name || data.username,
          });
        })
        .catch(() => {})
        .finally(() => setIsLoadingUser(false));
    }
    // eslint-disable-next-line
  }, [isUnknownUser]);

  if (!comment) return null;

  const handleDelete = () => {
    if (comment._id && onDelete) {
      onDelete(comment._id);
    }
  };

  const handleToggleReaction = (emoji: Emoji) => {
    if (!commentId) return;
    setIsReactionsOpen(false);
    handleCommentReactionChange({ commentId, emoji });
  };

  const target = UserReactionIcon ? (
    <UserReactionIcon onClick={() => setIsReactionsOpen(true)} />
  ) : (
    <IconFaceTool
      className={classes.emojisIcon}
      onClick={() => setIsReactionsOpen(true)}
    />
  );

  return (
    <div className={classes.root}>
      <div className={classes.infoContainer}>
        {isLoadingUser ? (
          <>
            <Skeleton className={classes.avatarSkeleton} />
            <Skeleton className={classes.usernameSkeleton} />
          </>
        ) : (
          <>
            <Avatar size={24} imageSrc={avatarSrc} className={classes.avatar} />
            <Text
              size={TypographyT4}
              weight={FontWeights.semibold}
              color={NegativeColors.base.default}
            >
              {ownedByUser ? `${username} (${translate('you')})` : username}
            </Text>
            {comment.createdAt && (
              <Text
                size={TypographyT3}
                weight={FontWeights.medium}
                color={TextColors.tint2}
              >
                {getRelativeTime(comment.createdAt)}
              </Text>
            )}
          </>
        )}
      </div>

      {isEditing ? (
        <div className={classes.editContainer} ref={editContainerRef}>
          <TextArea
            value={editText}
            onChange={handleEditChange}
            {...(editRestricted && { status: TextAreaStatuses.Error })}
            rightActions={[
              <Button
                key="delete-comment"
                centerIcon={IconDelete}
                size={ButtonSizeSM}
                onClick={handleDelete}
                skin={ButtonSkins[button_skin]}
                aria-label='Delete comment'
              />,
              <Button
                key="save-edit"
                centerIcon={IconSendOutline}
                size={ButtonSizeSM}
                onClick={handleEditSave}
                isDisabled={!editText || editText === comment.text}
                skin={ButtonSkins[button_skin]}
                aria-label='Save comment'
              />,
            ]}
          />
        </div>
      ) : (
        <div className={classes.commentContainer}>
          <Text
            size={TypographyT4}
            weight={FontWeights.medium}
            color={TextColors.tint3}
          >
            {comment.text}
          </Text>
          {ownedByUser && !hideActions ? (
            <div className={classes.actionsContainer}>
              <IconEditOutline
                className={classes.actionIcon}
                onClick={handleEdit}
                aria-label='Edit comment'
                role='button'
                tabIndex={0}
                onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleEdit(event as unknown as Parameters<typeof handleEdit>[0]); } }}
              />
              <IconDelete
                className={classes.actionIcon}
                onClick={handleDelete}
                aria-label='Delete comment'
                role='button'
                tabIndex={0}
                onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleDelete(); } }}
              />
            </div>
          ) : (
            !hideActions && (
              <Reactions
                target={target}
                isOpen={isReactionsOpen}
                setIsOpen={setIsReactionsOpen}
                placement={Placements.TopStart}
                toggleReaction={handleToggleReaction}
                activeEmoji={userReaction?.emoji}
              />
            )
          )}
        </div>
      )}
      <Divider isRounded />
    </div>
  );
};

export default Comment;
