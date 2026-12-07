import { MutableRefObject } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { AbsolutesBlackColors } from '@picsart/design-system/foundation/absolutesBlackColors';
import { TypographyT2 } from '@picsart/design-system/foundation/typography';
import { ImageFrame } from '@picsart/design-system/components/ImageFrame';
import { FontWeights } from '@picsart/design-system/foundation/fonts';
import { Carousel } from '@picsart/design-system/components/Carousel';
import SourcePhoto from './source-photo';
import { Text } from '@picsart/design-system/components/Text';

import useGenerateFilter from '@/components/Preview/components/Filters/hooks/useGenerateFilter';
import { IAppStore, useAppStore } from '@/store';
import useStyles from '@/components/Preview/components/Filters/styles';

type Props = {
  imageUrl: string;
  imageId: string;
  isNewGenerated: MutableRefObject<boolean>;
  isPreviewOpen: boolean;
};

const selector = (state: IAppStore) => ({
  remoteSettings: state.remoteSettings,
  imageFilterStates: state.imageFilterStates,
  setSelectedFilterId: state.setSelectedFilterId,
  setIsGenerating: state.setIsGenerating,
  setGeneratedFilterUrlAndIndex: state.setGeneratedFilterUrlAndIndex,
  setFaceCheckPassed: state.setFaceCheckPassed,
});

const Filters = ({
  imageUrl,
  imageId,
  isNewGenerated,
  isPreviewOpen,
}: Props) => {
  const translate = useTranslator();
  const classes = useStyles();
  const { remoteSettings, imageFilterStates } = useAppStore(selector);

  const filterState = imageFilterStates[imageId];
  const selectedFilterId = filterState?.selectedFilterId ?? null;

  const filters =
    (remoteSettings.shared_album_miniapp_config.ai_filters?.paid ?? []).slice(0,1); // TODO: remove one filters aren't optional

  const { handleGenerateFilter } = useGenerateFilter({
    imageId,
    imageUrl,
    isNewGenerated,
    isPreviewOpen,
  });

  const isGeneratingAnimation = filterState?.isGeneratingAnimation ?? false;

  return (
    <div className={classes.root}>
      <Carousel isMultiSlide hideArrows hidePagination>

        {filters.map((filter) => (
          <ImageFrame
            key={filter.id}
            className={classes.filterItem}
            role="button"
            aria-label={`Apply ${filter.name}`}
            onKeyDown={(event) => {if(event.key === 'Enter' || event.key === ' '){event.preventDefault();if(imageId === 'memory-0' && !filterState?.isGeneratingFilter && !isGeneratingAnimation)handleGenerateFilter(filter.id)}}}
            isInteractive
            isActive={selectedFilterId === filter.id}
            isDisabled={
              imageId !== 'memory-0' || filterState?.isGeneratingFilter || isGeneratingAnimation
            }
            onClick={() => handleGenerateFilter(filter.id)}
          >
            {filter.previewUrl && (
              <SourcePhoto
                src={filter.previewUrl}
                alt={filter.name}
                className={classes.filterImage}
              />
            )}
            <Text
              size={TypographyT2}
              weight={FontWeights.semibold}
              color={AbsolutesBlackColors.text.default}
              className={classes.filterLabel}
            >
              {translate(filter.name)}
            </Text>
          </ImageFrame>
        ))}
      </Carousel>
    </div>
  );
};

export default Filters;
