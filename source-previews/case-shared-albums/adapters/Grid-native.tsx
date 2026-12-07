import { memo } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { IconDelete } from '@picsart/design-system/foundation/icons/IconDelete';
import { ImageFrame } from '@picsart/design-system/components/ImageFrame';
import { Skeleton } from '@picsart/design-system/components/Skeleton';
import SourcePhoto from './source-photo';
import {
  Button,
  ButtonSizeSM,
  ButtonSkinAbsoluteWhite,
} from '@picsart/design-system/components/Button';

import { IAppStore, getAppStore, useAppStore } from '@/store';
import { IImage } from '@/store/data';
import useStyles from '@/components/Body/components/Grid/styles';

type Props = {
  images: IImage[];
  isLoading: boolean;
};

const SLOT_COUNT = 3;

const selector = (state: IAppStore) => ({
  uploadedData: state.uploadedData,
});

const Grid = ({ images, isLoading }: Props) => {
  const classes = useStyles();
  const translate = useTranslator();
  const length = images.length > SLOT_COUNT ? images.length : SLOT_COUNT;
  const { uploadedData } = useAppStore(selector);

  const handleRemove = (id: string) => {
    getAppStore().setUploadedFiles(
      uploadedData.filter((data) => data.id !== id),
      images.filter((image) => image.id !== id)
    );
  };

  return (
    <div className={classes.root}>
      {Array.from({ length }).map((_, index) => {
        const image = images[index];

        if (!image) {
          return (
            <div key={`placeholder-${index}`} className={classes.gridItem}>
              {isLoading ? <Skeleton className={classes.skeleton} /> : null}
            </div>
          );
        }

        return (
          <ImageFrame
            key={image.id}
            contentClassName={classes.gridItem}
            isInteractive={false}
          >
            {isLoading ? (
              <Skeleton className={classes.skeleton} />
            ) : (
              <SourcePhoto
                src={image.url}
                alt={translate('grid item')}
                className={classes.image}
              />
            )}
            {!isLoading && (
              <Button
                className={classes.cross}
                aria-label={`Remove photo ${index + 1}`}
                skin={ButtonSkinAbsoluteWhite}
                centerIcon={IconDelete}
                onClick={() => handleRemove(image.id)}
                size={ButtonSizeSM}
              />
            )}
          </ImageFrame>
        );
      })}
    </div>
  );
};

export default memo(Grid);
