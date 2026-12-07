import { LoadingCard } from '@picsart/design-system/components/LoadingCard';
import { Skeleton } from '@picsart/design-system/components/Skeleton';
import { useTranslator } from '@picsart/rc/services/localization';

import { IAppStore, useAppStore } from '@/store';
import useStyles from '@/components/Preview/components/FilterOverlay/styles';
import animationData from '../public/media/native-image-loading.json';

const selector = (state: IAppStore) => ({
  remoteSettings: state.remoteSettings,
});

const FilterOverlay = () => {
  const translate = useTranslator();
  const classes = useStyles();

  const { remoteSettings } = useAppStore(selector);
  const { title, subtitle } =
    remoteSettings.shared_album_miniapp_config.ai_filters?.loading ?? {}; // TODO: remove one filters aren't optional

  return (
    <div className={classes.root}>
      <div className={classes.skeleton} style={{background:'rgba(255,255,255,.84)',backdropFilter:'blur(5px)'}} />
      <LoadingCard
        className={classes.loader}
        mediaType="lottie"
        src={animationData as any}
        title={translate(title ?? '')}
        description={translate(subtitle ?? '')}
      />
    </div>
  );
};

export default FilterOverlay;
