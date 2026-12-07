import { memo } from 'react';
import SourcePhoto from './source-photo';

import { useTranslator } from '@picsart/rc/services/localization';
import { IconTickCircleFilled } from '@picsart/design-system/foundation/icons/IconTickCircleFilled';

import useStyles from '@/components/Body/components/PrintGridItem/styles';

type Props = {
  src: string;
  isSelected?: boolean;
  onClick: (src: string) => void;
};

const PrintGridItem = ({ src, isSelected, onClick }: Props) => {
  const classes = useStyles({ isSelected });
  const translate = useTranslator();

  return (
    <div className={classes.root} onClick={() => onClick(src)}>
      <SourcePhoto className={classes.image} src={src} alt={translate('print item')} />
      {isSelected && <IconTickCircleFilled className={classes.tick} />}
    </div>
  );
};

export default memo(PrintGridItem);
