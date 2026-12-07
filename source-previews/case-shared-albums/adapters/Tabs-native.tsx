import { ElementType } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { ControlStartIconColors } from '@picsart/design-system/foundation/controlStartIconColors';
import { PrimaryColors } from '@picsart/design-system/foundation/primaryColors';
import { Placements, Tooltip } from '@picsart/design-system/components/Tooltip';
import {
  Tab,
  Tabs as TabsDS,
  TabsSizesXL,
} from '@picsart/design-system/components/Tabs';

import {
  INDEX_TO_SCREEN_MAP,
  TABS,
} from '@/components/Header/components/Tabs/consts/content';
import { ACTIONS, ALBUM_CLICK, HOME_SCREEN } from '@/constants/analytics';
import useGetAnalyticsParams from '@/hooks/useGetAnalyticsParams';
import { IAppStore, getAppStore, useAppStore } from '@/store';
import sendAnalyticsEvent from '@/utils/sendAnalyticsEvent';
import { ONBOARDING_TOOLTIP } from '@/constants/onboarding';
import { OnboardingStep } from '@/types/onboarding';
import useStyles from '@/components/Header/components/Tabs/styles';

const selector = (state: IAppStore) => ({
  currentScreen: state.currentScreen,
  onboardingStep: state.onboardingStep,
  showAnimation: state.showAnimation,
  remoteSettings: state.remoteSettings,
});

const Tabs = () => {
  const translate = useTranslator();
  const { currentScreen, onboardingStep, showAnimation, remoteSettings } =
    useAppStore(selector);
  const { themeParams, ownerParams, nameParams } = useGetAnalyticsParams();

  const { tooltips } = remoteSettings.shared_album_miniapp_config;

  const classes = useStyles({
    disableMouseEvents: showAnimation,
    lowerZIndex: onboardingStep === OnboardingStep.SharedWith,
  });

  const currentTabIndex = TABS.findIndex((tab) => tab.name === currentScreen);

  const handleTabChange = (index: number) => {
    sendAnalyticsEvent(ALBUM_CLICK, {
      action: ACTIONS.tab,
      tab: TABS[index].analyticsName,
      screen: HOME_SCREEN,
      ...themeParams,
      ...ownerParams,
      ...nameParams,
    });
    if (showAnimation) return;

    getAppStore().setCurrentScreen(
      INDEX_TO_SCREEN_MAP[index as keyof typeof INDEX_TO_SCREEN_MAP]
    );
  };

  const renderTabIcon = (Icon: ElementType, isActive: boolean) => (
    <Icon
      className={classes.tabIcon}
      fill={
        isActive ? PrimaryColors.base.default : ControlStartIconColors.default
      }
    />
  );

  return (
    <TabsDS
      className={classes.root}
      size={TabsSizesXL}
      value={currentTabIndex !== -1 ? currentTabIndex : 0}
      onChange={handleTabChange}
    >
      {TABS.map(({ name, Icon, hasAnimation, animationStep }) => {
        const isActive = currentScreen === name;
        const highlight = showAnimation && animationStep === onboardingStep;

        return (
          <Tab key={name} className={classes.tab} isActive={isActive}><span className="portfolio-sr-only">{name === 'home' ? 'Album photos' : 'Print photos'}</span>
            {showAnimation && hasAnimation ? (
              <Tooltip
                className={classes.tooltip}
                target={renderTabIcon(Icon, isActive)}
                isOpen={highlight}
                placement={Placements.BottomEnd}
                zIndex={1001}
              >
                {translate(
                  tooltips[OnboardingStep.Album] ||
                    ONBOARDING_TOOLTIP[OnboardingStep.Album]
                )}
              </Tooltip>
            ) : (
              renderTabIcon(Icon, isActive)
            )}
          </Tab>
        );
      })}
    </TabsDS>
  );
};

export default Tabs;
