import { MouseEvent, useCallback } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { IconArrowRight } from '@picsart/design-system/foundation/icons/IconArrowRight';
import { TextColors } from '@picsart/design-system/foundation/textColors';
import { ImageFrame } from '@picsart/design-system/components/ImageFrame';
import { FontWeights } from '@picsart/design-system/foundation/fonts';
import { Text } from '@picsart/design-system/components/Text';
import {
  TypographyT3,
  TypographyT4,
} from '@picsart/design-system/foundation/typography';
import {
  Button,
  ButtonSizeSM,
  ButtonSkinSecondary,
  ButtonVariants,
} from '@picsart/design-system/components/Button';

import {
  ACTIONS,
  ALBUM_CLICK,
  ONBOARDING_INVITATION,
} from '@/constants/analytics';
import OnboardingButton from '@/components/Body/components/OnboardingButton';
import TitleContainer from '@/components/Body/components/TitleContainer';
import useGetAnalyticsParams from '@/hooks/useGetAnalyticsParams';
import { openInvitationMiniApp } from '@/utils/miniAppsUtils';
import { IAppStore, getAppStore, useAppStore } from '@/store';
import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import { OnboardingStep } from '@/types/onboarding';
import { getUsers } from '@/services/userService';
import { Screens } from '@/types/screens';
import useStyles from '@/components/Body/components/OnboardingInvite/styles';

const selector = (state: IAppStore) => ({
  albumId: state.albumId,
  navigateTo: state.navigateTo,
  remoteSettings: state.remoteSettings,
  ownerId: state.ownerId,
});

const OnboardingInvite = () => {
  const classes = useStyles();
  const translate = useTranslator();

  const { navigateTo, albumId, remoteSettings, ownerId } =
    useAppStore(selector);

  const { button_skin } = remoteSettings.shared_album_miniapp_config;
  const {
    title,
    description,
    invite_text,
    button_title,
    invite_button_title,
    footer_text,
  } = remoteSettings.shared_album_miniapp_config.onboarding_invite;
  const { themeParams } = useGetAnalyticsParams();

  const navigateToHome = useCallback(
    (
      e: MouseEvent<
        HTMLAnchorElement | HTMLButtonElement | HTMLLabelElement,
        globalThis.MouseEvent
      >
    ) => {
      e.stopPropagation();
      e.preventDefault();

      sendAnalyticsEvent(ALBUM_CLICK, {
        action: ACTIONS.main,
        screen: ONBOARDING_INVITATION,
        ...themeParams,
      });
      getAppStore().startOnboardingAnimation(true, OnboardingStep.Album);
      navigateTo(Screens.HOME);
      getUsers(albumId ?? '', ownerId ?? '');
    },
    [albumId, navigateTo, themeParams, ownerId]
  );

  const openInvitation = () => {
    sendAnalyticsEvent(ALBUM_CLICK, {
      action: ACTIONS.invite,
      screen: ONBOARDING_INVITATION,
      ...themeParams,
    });
    openInvitationMiniApp({ albumId, disableRestrictedRole: true });
  };

  return (
    <div className={classes.root}>
      <TitleContainer title={title} description={description} />

      <ImageFrame
        contentClassName={classes.inviteContainer}
        isInteractive={false}
      >
        <img
          src={invite_text.image}
          alt={translate('invite')}
          className={classes.image}
        />
        <div className={classes.rightSideContainer}>
          <div className={classes.inviteTextContainer}>
            <Text
              size={TypographyT4}
              weight={FontWeights.semibold}
              color={TextColors.base}
            >
              {translate(invite_text.title)}
            </Text>
            <Text
              size={TypographyT3}
              weight={FontWeights.medium}
              color={TextColors.tint1}
            >
              {translate(invite_text.description)}
            </Text>
          </div>
          <Button
            skin={ButtonSkinSecondary}
            variant={ButtonVariants.Outline}
            size={ButtonSizeSM}
            isFullWidth
            onClick={openInvitation}
          >
            {translate(invite_button_title)}
          </Button>
        </div>
      </ImageFrame>

      <div className={classes.footer}>
        <Text
          size={TypographyT4}
          weight={FontWeights.medium}
          color={TextColors.tint1}
        >
          {translate(footer_text)}
        </Text>
        <OnboardingButton
          title={button_title}
          onClick={navigateToHome}
          skin={button_skin}
          endIcon={IconArrowRight}
        />
      </div>
    </div>
  );
};

export default OnboardingInvite;
