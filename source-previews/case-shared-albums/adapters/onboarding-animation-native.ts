import { useEffect, useRef } from 'react';

import { getAppStore, IAppStore, useAppStore } from '@/store';
import { OnboardingStep } from '@/types/onboarding';

const selector = (state: IAppStore) => ({ showAnimation: state.showAnimation });

const AUTO_ADVANCE_DELAY = 4000;

const useOnboardingAnimation = () => {
  const { showAnimation } = useAppStore(selector);
  const autoAdvanceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!showAnimation || new URLSearchParams(location.search).has('native-gallery')) return;
    let timeoutId = autoAdvanceTimerRef.current;

    const advanceStep = () => {
      const { onboardingStep, setShowAnimation, setOnboardingStep } =
        getAppStore();

      if (onboardingStep >= OnboardingStep.SharedWith) {
        setShowAnimation(false);

        return;
      }

      setOnboardingStep(onboardingStep + 1);
    };

    const handleTouch = (e: MouseEvent) => {
      e.stopPropagation();

      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      advanceStep();
    };

    timeoutId = setTimeout(() => {
      advanceStep();
    }, AUTO_ADVANCE_DELAY);

    window.addEventListener('click', handleTouch);

    return () => {
      window.removeEventListener('click', handleTouch);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [showAnimation]);
};

export default useOnboardingAnimation;
