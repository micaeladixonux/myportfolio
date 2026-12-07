import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Button } from '@picsart/design-system/components/Button';
import { Text } from '@picsart/design-system/components/Text';
import { Tooltip } from '@picsart/design-system/components/Tooltip';
import { IconKeyboard } from '@picsart/design-system/foundation/icons/IconKeyboard';
import { IconVoiceover } from '@picsart/design-system/foundation/icons';
import { useTranslator } from '@picsart/rc/services/localization';
import useAgentDetails from '@/hooks/query/useAgentDetails';
import { toggleVoiceMute, unlockVoiceAudio } from '@/services/liveVoiceService';
import { getChat, useChatStore } from '@/store/chatStore/chatStore';
import { useVoiceCallStore } from '@/store/voiceCallStore';
import { cleanTranscriptText } from '@/utils/voiceText';
import VoiceWaveform from './VoiceWaveform';
import styles from './VoiceCall.module.scss';

// The overlay is dark in both themes, so its tooltips keep one dark surface.
const CONTROL_TOOLTIP_SURFACE = '#292529';

interface VoiceCallBarProps {
  onSwitchToKeyboard: () => void;
}

function VoiceCallBar({ onSwitchToKeyboard }: VoiceCallBarProps) {
  const translate = useTranslator();
  const status = useVoiceCallStore((state) => state.status);
  const agentId = useVoiceCallStore((state) => state.agentId);
  const threadId = useVoiceCallStore((state) => state.threadId);
  const isMuted = useVoiceCallStore((state) => state.isMuted);
  const needsAudioUnlock = useVoiceCallStore((state) => state.needsAudioUnlock);
  const errorMessage = useVoiceCallStore((state) => state.errorMessage);
  const isExpiryWarning = useVoiceCallStore((state) => state.isExpiryWarning);
  const turns = useVoiceCallStore((state) => state.turns);
  const isAgentThinking = useChatStore((state) =>
    agentId && threadId
      ? getChat(state, agentId, threadId).isAgentTyping
      : false
  );
  const { data: agentDetails } = useAgentDetails(agentId ?? '');

  const currentTurn = useMemo(() => {
    const spokenTurns = turns
      .map((turn) => ({ ...turn, text: cleanTranscriptText(turn.text) }))
      .filter((turn) => turn.text.length > 0);
    return spokenTurns[spokenTurns.length - 1];
  }, [turns]);
  const transcriptCopyRef = useRef<HTMLDivElement>(null);
  const agentName =
    agentDetails?.agent_name ??
    agentDetails?.display_name ??
    translate('Agent');
  const isActive = status === 'active';
  const muteLabel = isMuted
    ? translate('Unmute microphone')
    : translate('Mute microphone');
  const isAgentSpeaking =
    currentTurn?.role === 'assistant' && currentTurn.isOpen;

  useEffect(() => {
    if (status === 'idle') return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSwitchToKeyboard();
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onSwitchToKeyboard, status]);

  useEffect(() => {
    if (status !== 'connecting') return;
    window.requestAnimationFrame(() => {
      document.getElementById('voice-call-keyboard-button')?.focus({ preventScroll: true });
    });
  }, [status]);

  useLayoutEffect(() => {
    const transcriptCopy = transcriptCopyRef.current;
    if (!transcriptCopy) return;
    transcriptCopy.scrollTop = transcriptCopy.scrollHeight;
  }, [currentTurn?.text]);

  if (status === 'idle') return null;

  const statusLabel = (() => {
    if (status === 'connecting') return translate('Connecting...');
    if (status === 'error') {
      return errorMessage ?? translate('Voice call error');
    }
    if (status === 'ended') return translate('Call ended');
    if (isExpiryWarning) return translate('Call ends soon');
    if (isAgentSpeaking) return `${agentName} ${translate('is speaking...')}`;
    if (isAgentThinking) return `${agentName} ${translate('is thinking...')}`;
    if (isMuted) return translate('Muted');
    return `${agentName} ${translate('is listening...')}`;
  })();

  return (
    <section
      id="voice-call-mode"
      className={styles.overlay}
      role="region"
      aria-label={translate('Live voice mode')}
      data-testid="voice-call-mode"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.content}>
        <VoiceWaveform isActive={isActive} isMuted={isMuted} />

        <div className={styles.transcript} aria-live="polite">
          {currentTurn && (
            <div
              className={styles.transcriptLine}
              data-speaker={currentTurn.role}
              key={currentTurn.id}
            >
              <Text size="t3" className={styles.speakerLabel}>
                {currentTurn.role === 'assistant'
                  ? agentName
                  : translate('You')}
              </Text>
              <div
                ref={transcriptCopyRef}
                className={styles.transcriptCopyViewport}
              >
                <Text
                  size="t7"
                  color="tint-1"
                  className={styles.transcriptCopy}
                >
                  {currentTurn.text}
                </Text>
              </div>
            </div>
          )}
        </div>

        <div
          className={styles.controls}
          role="group"
          aria-label={translate('Voice controls')}
        >
          <div className={styles.controlItem} data-muted={isMuted}>
            <Tooltip
              placement="top"
              trigger="hover"
              zIndex={1000}
              isWithTestIds
              isArrowHidden
              isNotClickable
              secondaryColor={CONTROL_TOOLTIP_SURFACE}
              className={styles.controlTooltip}
              contentClassName={styles.controlTooltipContent}
              target={
                <Button
                  centerIcon={IconVoiceover}
                  size="small"
                  skin="neutral"
                  className={styles.muteButton}
                  onClick={toggleVoiceMute}
                  dataTestId="voice-call-mute-button"
                  isDisabled={!isActive}
                  aria-pressed={isMuted}
                  aria-label={muteLabel}
                />
              }
            >
              {muteLabel}
            </Tooltip>
          </div>
          <div className={styles.controlItem}>
            <Tooltip
              placement="top"
              trigger="hover"
              zIndex={1000}
              isWithTestIds
              isArrowHidden
              isNotClickable
              secondaryColor={CONTROL_TOOLTIP_SURFACE}
              className={styles.controlTooltip}
              contentClassName={styles.controlTooltipContent}
              target={
                <Button
                  id="voice-call-keyboard-button"
                  centerIcon={IconKeyboard}
                  size="small"
                  skin="primary"
                  className={styles.keyboardButton}
                  onClick={onSwitchToKeyboard}
                  dataTestId="voice-call-keyboard-button"
                  aria-label={translate('Exit voice and switch to keyboard')}
                />
              }
            >
              {translate('Exit voice')}
            </Tooltip>
          </div>
        </div>

        {needsAudioUnlock && isActive && (
          <Button
            size="small"
            skin="neutral"
            className={styles.audioUnlock}
            onClick={unlockVoiceAudio}
            dataTestId="voice-call-unlock-audio"
          >
            {translate('Enable agent audio')}
          </Button>
        )}

        <Text
          size="t8"
          className={styles.status}
          role={status === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {statusLabel}
        </Text>
      </div>
    </section>
  );
}

export default VoiceCallBar;
