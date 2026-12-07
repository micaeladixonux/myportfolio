import { useEffect } from 'react';

import {
  ACTIONS,
  ALBUM_PHOTO_CLICK,
  EDIT_TOOLS,
  HAPTIC,
} from '@/constants/analytics';
import { updateFilterHistoryItem } from '@/services/filtersHistoryService';
import { FilterStatus, IGeneratedFilterItem } from '@/types/filters';
import useGetAnalyticsParams from '@/hooks/useGetAnalyticsParams';
import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import { SuggestionType } from '@/types/albums';
import { getAppStore } from '@/store';

type Props = {
  imageId: string;
  generatedFilterItems: IGeneratedFilterItem[];
  setSelectedFilterId: (imageId: string, filterId: string | null) => void;
  setShowFilters: (showFilters: boolean) => void;
  setShowOriginal: (showOriginal: boolean) => void;
};

const useFilterActions = ({
  imageId,
  generatedFilterItems,
  setSelectedFilterId,
  setShowFilters,
  setShowOriginal,
}: Props) => {
  const {
    clearGeneratedFilterCache,
    setActiveIndex,
    imageFilterStates,
    albumId,
  } = getAppStore();
  const { themeParams, ownerParams } = useGetAnalyticsParams();

  const animationVideoUrl =
    imageFilterStates[imageId]?.animationVideoUrl ?? null;

  const handleRemoveGeneratedFilter = (filterId: string) => {
    const historyId = imageFilterStates[imageId]?.filterHistoryIds?.[filterId];
    if (historyId) {
      updateFilterHistoryItem(historyId, FilterStatus.DELETED);
    }

    clearGeneratedFilterCache(imageId, filterId);
    const remaining = generatedFilterItems.filter(
      (i) => i.filterId !== filterId
    );
    const nextId =
      remaining.length > 0 ? remaining[remaining.length - 1].filterId : null;

    // Account for animation slide offset when calculating next index
    const animationOffset = animationVideoUrl ? 1 : 0;
    const nextIndex = nextId ? remaining.length + animationOffset : 0;

    setSelectedFilterId(imageId, nextId);
    setActiveIndex(imageId, nextIndex);

    if (!nextId) setShowOriginal(false);

    sendAnalyticsEvent(ALBUM_PHOTO_CLICK, {
      action: ACTIONS.delete,
      photo_id: imageId,
      album_id: albumId,
      screen: EDIT_TOOLS,
      tool: SuggestionType.AI_FILTER,
      sub_tool: filterId,
      ...themeParams,
      ...ownerParams,
    });

    sendAnalyticsEvent(HAPTIC, {});
  };

  const handleRemoveAnimation = () => {
    const { clearAnimationCache } = getAppStore();
    const animationHistoryId =
      imageFilterStates[imageId]?.animationHistoryId ?? null;

    if (animationHistoryId) {
      updateFilterHistoryItem(animationHistoryId, FilterStatus.DELETED);
    }

    clearAnimationCache(imageId);

    // Fall back to last filter item or original
    const nextId =
      generatedFilterItems.length > 0
        ? generatedFilterItems[generatedFilterItems.length - 1].filterId
        : null;
    const nextIndex = nextId ? generatedFilterItems.length : 0;

    setSelectedFilterId(imageId, nextId);
    setActiveIndex(imageId, nextIndex);

    if (!nextId) setShowOriginal(false);
  };

  useEffect(() => {
    setShowFilters(getAppStore().portfolioScenario==='editing');
    setShowOriginal(false);
  }, [imageId, setShowFilters, setShowOriginal]);

  return { handleRemoveGeneratedFilter, handleRemoveAnimation };
};

export default useFilterActions;
