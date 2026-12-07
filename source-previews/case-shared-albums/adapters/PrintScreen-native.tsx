import { useState } from 'react';

import { useTranslator } from '@picsart/rc/services/localization';
import { IconPrintToDeliver } from '@picsart/design-system/foundation/icons/IconPrintToDeliver';
import { Button, ButtonSizeLG } from '@picsart/design-system/components/Button';

import {
  PRINT,
  PRINT_GRID_TITLE,
} from '@/components/Body/components/PrintScreen/consts/content';
import PrintGrid from '@/components/Body/components/PrintGrid';
import { PACKAGE_ID, PRINT_MINIAPP_PACKAGE_ID } from '@/constants/common';
import { IAppStore, useAppStore } from '@/store';
import { ButtonSkins } from '@/constants/skins';
import { BASE_URL } from '@/constants/apis';
import { getContext } from '@/context';
import useStyles from '@/components/Body/components/PrintScreen/styles';

const selector = (state: IAppStore) => ({
  albumContent: state.albumContent,
  cupidEdits: state.cupidEdits,
  albumId: state.albumId,
  albumType: state.albumType,
  remoteSettings: state.remoteSettings,
});

const PrintScreen = () => {
  const classes = useStyles();
  const translate = useTranslator();

  const [externalImageUrl, setExternalImageUrl] = useState<string | null>(null);
  const { albumContent, cupidEdits, albumId, albumType, remoteSettings } =
    useAppStore(selector);
  const { button_skin } = remoteSettings.shared_album_miniapp_config;

  const handlePrint = async () => {
    const encodedJSON = encodeURIComponent(
      JSON.stringify({
        externalImageUrl: [externalImageUrl],
        backDeepLink: `picsart://miniapp_2_editor?package-id=com.picsart.shared-album&albumId=${albumId}&albumType=${albumType}`,
      })
    );

    getContext().handlers.navigate(
      `${BASE_URL}/create/editor?category=miniapps&app=${PRINT_MINIAPP_PACKAGE_ID}&origin=${PACKAGE_ID}&image=${externalImageUrl}`,
      `picsart://apps?experience=edit&mapp=${PRINT_MINIAPP_PACKAGE_ID}&edit_color=00000000&origin=${PACKAGE_ID}&exportToPrint=${encodedJSON}`,
      `picsart://apps?experience=edit&mapp=${PRINT_MINIAPP_PACKAGE_ID}&edit_color=00000000&origin=${PACKAGE_ID}&exportToPrint=${encodedJSON}`
    );
  };

  return (
    <div className={classes.root}>
      <PrintGrid
        images={[...albumContent, ...cupidEdits]}
        title={translate(PRINT_GRID_TITLE)}
        externalImageUrl={externalImageUrl}
        setSelectedImage={setExternalImageUrl}
      />
      <Button
        skin={ButtonSkins[button_skin]}
        startIcon={IconPrintToDeliver}
        size={ButtonSizeLG}
        isFullWidth
        onClick={handlePrint}
        isDisabled
      >
        {translate(PRINT)}
      </Button>
    </div>
  );
};

export default PrintScreen;
