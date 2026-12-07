import { Button } from '@picsart/design-system/components/Button';
import { Text } from '@picsart/design-system/components/Text';
import { IconArrowUpRight } from '@picsart/design-system/foundation/icons/IconArrowUpRight';
import { useHomeStarter } from './state';
import { homeStarters } from './starters';
import styles from './HomeStarters.module.scss';

export default function HomeStarters() {
  const { start, disabled } = useHomeStarter();

  return <div className={styles.starters} role="group" aria-label="Ideas to get started">
    {homeStarters.map(starter => <Button key={starter.id} className={styles.card} variant="outlined" skin="negative"
      dataTestId={`home-starter-${starter.id}`} aria-label={starter.title} isDisabled={disabled} onClick={() => start(starter.prompt)}>
      <span className={styles.cardContent}>
        <img className={styles.illustration} src={starter.illustration} alt="" draggable={false} />
        <span className={styles.caption}>
          <span className={styles.titleRow}><Text size="t4" weight="semibold" color="base">{starter.title}</Text><IconArrowUpRight className={styles.arrow} aria-hidden="true" /></span>
          <Text size="t2" color="tint-2">{starter.description}</Text>
        </span>
      </span>
    </Button>)}
  </div>;
}
