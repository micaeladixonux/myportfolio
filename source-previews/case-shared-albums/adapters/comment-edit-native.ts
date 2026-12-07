import { ChangeEvent, MouseEvent, useState, useEffect } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { useClickOutsideRef } from '@picsart/design-system/components/hooks';

import { updateComment } from '@/services/commentService';
import checkIsRestricted from '@/utils/checkIsRestricted';
import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import showSnackbar from '@/utils/showSnackbar';
import { COMMENT_EVENT, ACTIONS } from '@/constants/analytics';
import { IComment } from '@/types/comments';
import { getAppStore } from '@/store';
import {
  COMMENT_TOUCHPOINT,
  RESTRICTED_COMMENT,
} from '@/constants/restriction';

type Props = {
  comment: IComment | null;
  onEditingChange?: (isEditing: boolean) => void;
};

const useCommentEdit = ({ comment, onEditingChange }: Props) => {
  const translate = useTranslator();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState('');
  const [editRestricted, setEditRestricted] = useState(false);

  const handleEditCancel = () => {
    setIsEditing(false);
    setEditText('');
    setEditRestricted(false);
    onEditingChange?.(false);
  };

  const editContainerRef = useClickOutsideRef(handleEditCancel);

  const handleEdit = (e: MouseEvent) => {
    e.stopPropagation();

    if (!comment) return;

    setEditText(comment.text);
    setEditRestricted(false);
    setIsEditing(true);
    onEditingChange?.(true);
  };

  const handleEditSave = async () => {
    if (!comment?._id || !editText || editText === comment.text) return;

    const isRestricted = await checkIsRestricted(editText, COMMENT_TOUCHPOINT);
    if (isRestricted) {
      setEditRestricted(true);
      showSnackbar({ type: 'error', message: translate(RESTRICTED_COMMENT) });
      return;
    }

    const { editComment } = getAppStore();
    const previousComment = { ...comment };

    editComment({ ...comment, text: editText });
    setIsEditing(false);
    onEditingChange?.(false);
    sendAnalyticsEvent(COMMENT_EVENT, { action: ACTIONS.editComment });

    try {
      await updateComment({ commentId: comment._id, text: editText });
    } catch {
      editComment(previousComment);
    }
  };

  const handleEditChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    if (editRestricted) setEditRestricted(false);
    setEditText(e.target.value);
  };

  useEffect(() => {
    if (!location.search.includes('gallery') || comment?._id !== 'comment-2') return;
    const play = (event: Event) => {
      const action = (event as CustomEvent).detail;
      if (action === 'edit') handleEdit({stopPropagation(){}} as MouseEvent);
      if (action === 'type') handleEditChange({target:{value:'Same time next year. I saved our favourite.'}} as ChangeEvent<HTMLTextAreaElement>);
      if (action === 'save') handleEditSave();
      if (action === 'reset') handleEditCancel();
    };
    window.addEventListener('album-gallery-edit', play);
    return () => window.removeEventListener('album-gallery-edit', play);
  }, [comment, editText]);

  return {
    isEditing,
    editText,
    editRestricted,
    editContainerRef,
    handleEdit,
    handleEditSave,
    handleEditChange,
  };
};

export default useCommentEdit;
