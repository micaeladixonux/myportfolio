import {
  ReactionCelebrate,
  ReactionFunny,
  ReactionLike,
  ReactionLove,
  ReactionLove1,
  ReactionWow,
} from '@picsart/design-system/foundation/reactions';

import { Emoji } from '@/types/reactions';

export const REACTIONS = [
  {
    id: Emoji.LIKE,
    emoji: ReactionLike,
    animationUrl:
      './media/reaction-0.json',
  },
  {
    id: Emoji.HEART,
    emoji: ReactionLove1,
    animationUrl:
      './media/reaction-1.json',
  },
  {
    id: Emoji.HEART_EYES,
    emoji: ReactionLove,
    animationUrl:
      './media/reaction-2.json',
  },
  {
    id: Emoji.FUNNY,
    emoji: ReactionFunny,
    animationUrl:
      './media/reaction-3.json',
  },
  {
    id: Emoji.CHEER,
    emoji: ReactionCelebrate,
    animationUrl:
      './media/reaction-4.json',
  },
  {
    id: Emoji.WOW,
    emoji: ReactionWow,
    animationUrl:
      './media/reaction-5.json',
  },
];

export const SUPPORTED_EMOJI_IDS = new Set(REACTIONS.map((r) => r.id));

export const isSupportedReaction = (emoji: string): boolean =>
  SUPPORTED_EMOJI_IDS.has(emoji as Emoji);
