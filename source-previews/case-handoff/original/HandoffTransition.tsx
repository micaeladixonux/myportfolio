import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { Text } from "@picsart/design-system/components/Text";
import { Button } from "@picsart/design-system/components/Button";
import { IconChevronDown } from "@picsart/design-system/foundation/icons/IconChevronDown";
import { IconCross } from "@picsart/design-system/foundation/icons/IconCross";
import AgentMatchBadge from "@/components/AgentMatchBadge/AgentMatchBadge";
import AgentAvatar from "@/components/AgentAvatar";
import ActionButton from "@/components/ActionButton";
import FocusTrap from "@/components/FocusTrap";
import { useAgent } from "@/hooks/query/useAgents";
import type { Message } from "@/types/chat";
import {
  useCollaboration,
  stopHandoff,
  retryHandoff,
  keepAura,
  bringAuraBack,
} from "./state";
import { isRunning, scenarios } from "./handoffModel";
import styles from "./HandoffTransition.module.scss";

export default function HandoffTransition({ message }: { message: Message }) {
  const { handoff, participants, expandedHandoffs } = useCollaboration();
  const scenario = scenarios[handoff.scenario];
  const { data: agent, isLoading } = useAgent(message.collaborationAgentId);
  const [preview, setPreview] = useState(false);
  const contextId = useId();
  const expanded = Boolean(expandedHandoffs[message.id]);
  const paused = handoff.phase === "stopped" || handoff.phase === "failed";
  const phase =
    handoff.phase === "stopped" ? handoff.resumePhase : handoff.phase;
  const resolved =
    phase === "receiving" || phase === "working" || phase === "complete";
  const received = phase === "working" || phase === "complete";
  const title = paused
    ? `Handoff ${handoff.phase === "failed" ? "interrupted" : "paused"}`
    : received
    ? `Handed off to ${scenario.name}`
    : resolved
    ? `Handing off to ${scenario.name}`
    : "Preparing the handoff";
  return (
    <div className={styles.handoff}>
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={paused ? styles.paused : undefined}
        data-testid="handoff-match-status"
      >
        <AgentMatchBadge
          resolved={resolved}
          title={title}
          description={
            paused
              ? "Your brief and visual are saved"
              : resolved
              ? scenario.role
              : `Getting ${scenario.name} up to speed…`
          }
          portrait={
            <AgentAvatar
              iconUrl={agent?.icon_url}
              displayName={scenario.name}
              size={44}
              icoSize={22}
              isLoading={isLoading}
            />
          }
        />
      </div>
      <div className={styles.actions}>
        {received && (
          <button
            className={styles.contextToggle}
            aria-controls={contextId}
            aria-expanded={expanded}
            onClick={() =>
              useCollaboration.setState((state) => ({
                expandedHandoffs: {
                  ...state.expandedHandoffs,
                  [message.id]: !expanded,
                },
              }))
            }
          >
            <Text size="t2" color="tint-2">
              {expanded ? "Hide shared context" : "View shared context"}
            </Text>
            <IconChevronDown fill="currentColor" />
          </button>
        )}
        {isRunning(handoff.phase) && (
          <Button
            dataTestId="pause-handoff"
            skin="negative"
            variant="text"
            size="small"
            onClick={stopHandoff}
          >
            Pause
          </Button>
        )}
        {paused && (
          <Button
            dataTestId="continue-handoff"
            skin="negative"
            variant="text"
            size="small"
            onClick={retryHandoff}
          >
            {handoff.phase === "failed" ? "Try again" : "Continue"}
          </Button>
        )}
      </div>
      {expanded && received && (
        <section
          id={contextId}
          className={styles.context}
          aria-label={`Context shared with ${scenario.name}`}
        >
          <div className={styles.contextItem}>
            <Text size="t3" weight="semibold">
              Campaign brief
            </Text>
            <Text size="t3" color="tint-1">
              Bold, playful and a little surreal. Magenta palette, vertical
              format, made for Instagram.
            </Text>
          </div>
          <button
            className={styles.visual}
            onClick={() => setPreview(true)}
            aria-label="Open shared approved visual"
          >
            <img
              src="./editor-image.png"
              alt="Summer campaign preview"
            />
            <div>
              <Text size="t3" weight="medium">
                Summer campaign visual
              </Text>
              <Text size="t2" color="tint-2">
                Approved · Version 2
              </Text>
            </div>
          </button>
          <div className={styles.contextItem}>
            <Text size="t3" weight="semibold">
              Your request
            </Text>
            <Text size="t3" color="tint-1">
              {message.collaborationRequest}
            </Text>
          </div>
          <div className={styles.continuity}>
            <Text size="t2" color="tint-2">
              {participants.includes("aura")
                ? "Aura is here for any changes to the visual direction."
                : `${scenario.name} has the context. Aura has stepped out.`}
            </Text>
            {!handoff.keepAura && (
              <Button
                dataTestId="keep-aura"
                skin="negative"
                variant="text"
                size="small"
                onClick={
                  participants.includes("aura") ? keepAura : bringAuraBack
                }
              >
                {participants.includes("aura")
                  ? "Keep Aura here"
                  : "Bring Aura back"}
              </Button>
            )}
          </div>
        </section>
      )}
      {preview &&
        createPortal(
          <div className={styles.backdrop} onClick={() => setPreview(false)}>
            <FocusTrap
              active
              options={{ onDeactivate: () => setPreview(false) }}
            >
              <section
                className={styles.preview}
                role="dialog"
                aria-modal="true"
                aria-label="Shared campaign visual"
                onClick={(event) => event.stopPropagation()}
              >
                <header>
                  <div>
                    <Text size="t5" weight="semibold">
                      Summer campaign visual
                    </Text>
                    <Text size="t3" color="tint-1">
                      Approved · Version 2 · Shared with {scenario.name}
                    </Text>
                  </div>
                  <ActionButton
                    Icon={IconCross}
                    aria-label="Close shared visual"
                    onClick={() => setPreview(false)}
                  />
                </header>
                <img
                  src="./editor-image.png"
                  alt="Approved campaign visual, a model in a magenta jacket above a city"
                />
              </section>
            </FocusTrap>
          </div>,
          document.body
        )}
    </div>
  );
}
