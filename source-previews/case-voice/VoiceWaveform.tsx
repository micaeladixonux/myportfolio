import { useEffect, useRef } from 'react';
import { readVoiceInputFrequencyData } from '@/services/liveVoiceService';
import styles from './VoiceCall.module.scss';

const BAR_COUNT = 36;
const MIN_BAR_HEIGHT = 5;

interface VoiceWaveformProps {
  isActive: boolean;
  isMuted: boolean;
}

function VoiceWaveform({ isActive, isMuted }: VoiceWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const frequencyData = new Uint8Array(64);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let animationFrameId = 0;
    let smoothedLevels = Array.from({ length: BAR_COUNT }, () => 0.08);

    const draw = (timestamp: number) => {
      if ((window as any).__portfolioPlaying === false) { animationFrameId = requestAnimationFrame(draw); return; }
      const pixelRatio = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      // A card can briefly have no layout while its dialog closes or flips.
      // Keep the loop alive so the waveform recovers once it is visible again.
      if (width <= 0 || height <= 0) {
        animationFrameId = window.requestAnimationFrame(draw);
        return;
      }
      const targetWidth = Math.round(width * pixelRatio);
      const targetHeight = Math.round(height * pixelRatio);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const hasLiveInput =
        isActive && !isMuted && readVoiceInputFrequencyData(frequencyData);
      const gap = Math.min(2.5, width / (BAR_COUNT * 2));
      const barWidth = (width - gap * (BAR_COUNT - 1)) / BAR_COUNT;
      const gradient = context.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, '#d737cf');
      gradient.addColorStop(0.52, '#ff4df0');
      gradient.addColorStop(1, '#bd32e7');
      context.fillStyle = gradient;

      smoothedLevels = smoothedLevels.map((previousLevel, index) => {
        const sourceIndex = Math.floor(
          (index / Math.max(1, BAR_COUNT - 1)) * (frequencyData.length - 1)
        );
        const liveLevel = frequencyData[sourceIndex] / 255;
        const ambientLevel = reducedMotion
          ? 0.1
          : 0.1 +
            Math.abs(Math.sin(timestamp / 520 + index * 0.47)) * 0.14;
        const nextLevel = hasLiveInput
          ? Math.max(ambientLevel, Math.pow(liveLevel, 0.82))
          : ambientLevel;
        const easing = nextLevel > previousLevel ? 0.48 : 0.18;
        return previousLevel + (nextLevel - previousLevel) * easing;
      });

      smoothedLevels.forEach((level, index) => {
        const edgeFalloff =
          0.72 + Math.sin((index / BAR_COUNT) * Math.PI) * 0.28;
        const barHeight = Math.max(
          MIN_BAR_HEIGHT,
          level * height * edgeFalloff
        );
        const positionX = index * (barWidth + gap);
        const positionY = (height - barHeight) / 2;
        const radius = Math.min(barWidth / 2, 2);

        context.beginPath();
        context.roundRect(positionX, positionY, barWidth, barHeight, radius);
        context.fill();
      });

      animationFrameId = window.requestAnimationFrame(draw);
    };

    animationFrameId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isActive, isMuted]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.waveform}
      aria-hidden="true"
      data-testid="voice-call-waveform"
    />
  );
}

export default VoiceWaveform;
