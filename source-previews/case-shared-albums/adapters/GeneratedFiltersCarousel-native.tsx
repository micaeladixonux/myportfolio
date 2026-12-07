import SourcePhoto from './source-photo';
import { MutableRefObject, useMemo } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { IconDelete } from '@picsart/design-system/foundation/icons/IconDelete';
import { InlineButton } from '@picsart/design-system/components/InlineButton';
import { ControlSizesSM } from '@picsart/design-system/components/helpers';
import {
  Carousel,
  CarouselVariants,
} from '@picsart/design-system/components/Carousel';
import {
  Button,
  ButtonSizeSM,
  ButtonSkinAbsoluteWhite,
} from '@picsart/design-system/components/Button';

import FilterOverlay from '@/components/Preview/components/FilterOverlay';
import CarouselVideo from '@/components/Preview/components/CarouselVideo';
import { getAppStore, IAppStore, useAppStore } from '@/store';
import { ANIMATE_ME_FILTER_ID } from '@/constants/apis';
import { IGeneratedFilterItem } from '@/types/filters';
import { IImage } from '@/store/data';
import useStyles from '@/components/Preview/components/GeneratedFiltersCarousel/styles';

type FilterConfig = {
  id: string;
  name: string;
};

type Props = {
  selectedImage: IImage;
  selectedFilterId: string | null;
  items: IGeneratedFilterItem[];
  filtersConfig: FilterConfig[];
  isFilterGenerating?: boolean;
  onDelete: (filterId: string) => void;
  isNewGenerated: MutableRefObject<boolean>;
  animationVideoUrl: string | null;
  onDeleteAnimation: () => void;
  singleButton?: boolean;
};

const selector = (state: IAppStore, selectedImageId: string) => ({
  activeFilterIndex:
    state.imageFilterStates[selectedImageId]?.activeFilterIndex ?? 0,
  activeFilterId: state.imageFilterStates[selectedImageId]?.selectedFilterId,
});

const GeneratedFiltersCarousel = ({
  selectedImage,
  selectedFilterId,
  items,
  filtersConfig,
  isFilterGenerating = false,
  isNewGenerated,
  onDelete,
  animationVideoUrl,
  onDeleteAnimation,
  singleButton = false,
}: Props) => {
  const translate = useTranslator();
  const classes = useStyles({
    isShowingOriginal: selectedFilterId === null,
    singleButton,
  });

  const { activeFilterIndex } = useAppStore((state) =>
    selector(state, selectedImage.id)
  );

  // Offset for filter items: index 0 = Original, index 1 = animation (if exists), then filters
  const filterOffset = animationVideoUrl ? 2 : 1;

  const handleChange = (index: number) => {
    if(new URLSearchParams(location.search).has('native-gallery'))return;
    if (isNewGenerated.current) {
      // eslint-disable-next-line
      isNewGenerated.current = false;
      return;
    }

    const { imageFilterStates, setActiveIndex, setFilterType } = getAppStore();
    const currentIndex =
      imageFilterStates[selectedImage.id]?.activeFilterIndex ?? 0;

    if (index !== currentIndex) {
      setActiveIndex(selectedImage.id, index);

      if (index === 0) {
        setFilterType(selectedImage.id, null);
      } else if (animationVideoUrl && index === 1) {
        setFilterType(selectedImage.id, ANIMATE_ME_FILTER_ID);
      } else {
        setFilterType(
          selectedImage.id,
          items[index - filterOffset]?.filterId ?? null
        );
      }
    }
  };

  const slides = useMemo(() => {
    const result = [
      <div key="original" className={classes.slide}>
        <SourcePhoto
          src={selectedImage.url}
          alt={translate('Original')}
          className={classes.image}
        />
        <InlineButton
          className={classes.filterLabel}
          isWithoutBorder
          size={ControlSizesSM}
        >
          {translate('Original')}
        </InlineButton>
      </div>,
    ];

    if (animationVideoUrl) {
      result.push(
        <CarouselVideo
          key="animation"
          videoUrl={animationVideoUrl}
          posterUrl={selectedImage.posterUrl ?? ''}
          onDeleteAnimation={onDeleteAnimation}
        />
      );
    }

    items.forEach((item) => {
      const configName = filtersConfig.find(
        (f) => f.id === item.filterId
      )?.name;

      result.push(
        <div key={item.filterId} className={classes.slide}>
          <SourcePhoto
            src={item.url}
            alt={configName ?? item.filterId}
            className={classes.image}
          />
          {configName && (
            <InlineButton
              className={classes.filterLabel}
              isWithoutBorder
              size={ControlSizesSM}
            >
              {translate(configName)}
            </InlineButton>
          )}
          <Button
            className={classes.deleteButton}
            skin={ButtonSkinAbsoluteWhite}
            size={ButtonSizeSM}
            centerIcon={IconDelete}
            onClick={() => onDelete(item.filterId)}
          />
        </div>
      );
    });

    return result;
  }, [
    selectedImage.posterUrl,
    selectedImage.url,
    animationVideoUrl,
    items,
    filtersConfig,
    classes,
    translate,
    onDeleteAnimation,
    onDelete,
  ]);

  return (
    <div className={classes.root}>
      {isFilterGenerating && <FilterOverlay />}
      <Carousel
        variant={CarouselVariants.Swipe}
        hideArrows
        activeIndex={activeFilterIndex}
        className={classes.carousel}
        contentClassName={classes.carouselContent}
        onChange={handleChange}
      >
        {slides}
      </Carousel>
    </div>
  );
};

export default GeneratedFiltersCarousel;
