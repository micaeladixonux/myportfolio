import { useTranslator } from '@picsart/rc/services/localization';
import { AbsolutesBlackColors } from '@picsart/design-system/foundation/absolutesBlackColors';
import { TypographyT2 } from '@picsart/design-system/foundation/typography';
import { ImageFrame } from '@picsart/design-system/components/ImageFrame';
import { FontWeights } from '@picsart/design-system/foundation/fonts';
import { ANIMATE_ME } from '@/components/Preview/consts/content';
import SourcePhoto from './source-photo';
import { Text } from '@picsart/design-system/components/Text';

import { ANIMATE_ME_FILTER_ID } from '@/constants/apis';
import { IImageFilterState } from '@/types/filters';
import { IAppStore, useAppStore } from '@/store';
import useStyles from '@/components/Preview/components/AnimateMe/styles';

type Props = {
  defaultThumbnail: string;
  selectedFilterId: string;
  filterState: IImageFilterState;
  isGeneratingAnimation: boolean;
  handleGenerateAnimation: () => void;
};

const selector = (state: IAppStore) => ({
  remoteSettings: state.remoteSettings,
});

const AnimateMe = ({
  defaultThumbnail,
  selectedFilterId,
  filterState,
  isGeneratingAnimation,
  handleGenerateAnimation,
}: Props) => {
  const translate = useTranslator();
  const classes = useStyles();

  const { remoteSettings } = useAppStore(selector);
  const { animate_me } = remoteSettings.shared_album_miniapp_config;
  const { thumbnail_url, name } = animate_me;

  return (
    <ImageFrame
      className={classes.root}
      isInteractive
      isActive={selectedFilterId === ANIMATE_ME_FILTER_ID}
      isDisabled={true}
      onClick={handleGenerateAnimation}
    >
      <SourcePhoto
        src={thumbnail_url || defaultThumbnail}
        alt={translate(ANIMATE_ME)}
        className={classes.filterImage}
      />
      <Text
        size={TypographyT2}
        weight={FontWeights.semibold}
        color={AbsolutesBlackColors.text.default}
        className={classes.filterLabel}
      >
        {translate(name)}
      </Text>
    </ImageFrame>
  );
};

export default AnimateMe;
