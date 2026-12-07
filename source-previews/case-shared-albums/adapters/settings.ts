import { mockValentineTemplateIds } from '@/constants/mocks';
import {
  BACKGROUND_CREATE,
  BACKGROUND_INVITE,
  BACKGROUND_START,
  CREATE_ANIMATION,
  CUPID_ANIMATION_URL,
  IMAGES,
  INVITE_ANIMATION,
  MANAGE_FILES_DEEPLINK,
  ONBOARDING_ANIMATIONS,
  PAYWALL_DEEPLINK,
} from '@/constants/common';
import {
  BUTTON_TEXT,
  CHARACTERS_LIMIT,
  INPUT_PLACEHOLDER,
  INPUT_TITLE,
  TITLE,
  WARNING_MESSAGE,
} from '@/components/EditName/consts/content';
import {
  ALBUM_SELECTOR_TITLE,
  CREATE_BUTTON_TITLE,
  DESCRIPTION,
  LANDING_BACKGROUND,
  LANDING_TITLE,
} from '@/components/Body/components/Landing/consts/content';
import { ButtonSkinNames } from '@/constants/skins';
import {
  ANIMATE_ME_THUMBNAIL_URL,
  ANIMATE_WEBHOOK_ID,
  ANIMATE_WEBHOOK_ID_FREE,
} from '@/constants/apis';
import { ANIMATE_ME } from '@/components/Preview/consts/content';
// import { GENERATION_SUCCESSFUL } from '@/components/Preview/consts/content';
// import { MAX_AI_FILTERS } from '@/constants/filters';

export enum REMOTE_SETTINGS_TYPES {
  shared_album_miniapp_config = 'shared_album_miniapp_config',
  shared_album_miniapp_config_landing = 'shared_album_miniapp_config_landing',
}

// const previewUrl =
// 'https://cdn-cms-uploads.picsart.com/cms-uploads/5c484141-3d5c-4f41-b5a2-ef744ee4a7c5.png'; // TODO: delete this

const DEFAULT_SETTINGS = {
  title: 'Valentine’s album',
  button_skin: ButtonSkinNames.primary,
  onboarding_start: {
    description:
      "Create a magical album together. Share, edit, and celebrate the Valentine's season with your loved one.",
    features: [
      {
        title:
          'You can build your album together, each adding moments that matter most.',
        iconURL:
          'https://cdn-cms-uploads.picsart.com/cms-uploads/927e9f75-f5ba-4519-bd4a-896f5e952633.svg',
      },
      {
        title: 'Revisit the memories you love with hand-picked filters.',
        iconURL:
          'https://cdn-cms-uploads.picsart.com/cms-uploads/2282a1af-22d1-4c9a-8d7d-c4845c8091c5.svg',
      },
      {
        title: 'Add your own touches and see how the album grows.',
        iconURL:
          'https://cdn-cms-uploads.picsart.com/cms-uploads/2ebacdbf-090f-4360-a0a4-4057d80c5c01.svg',
      },
    ],
    button_title: "Start your Valentine's album",
    info_text: 'Your album is only visible to the people you choose to add.',
    icon: null,
  },
  onboarding_create: {
    title: "Let's start your album",
    description:
      'Add 3 photos to get started. You can add more later along with your special people.',
    button_title: 'Add 3 photos',
    button_title_success: 'Create Album',
  },
  onboarding_invite: {
    title: 'Better Together',
    description:
      'Your album only gets better when you invite the people who matter to you.',
    invite_text: {
      image:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/8be879e9-aa5e-4c42-9c0d-42ea65735dcc.svg',
      title: 'Share the love',
      description:
        "Invite your people to add their memories to the album.",
    },
    button_title: 'Continue',
    invite_button_title: 'Invite them now',
    footer_text: '(You can always do this later)',
  },
  album_content_section: {
    title: 'Our Memories',
    upload_photo_text: 'Upload a photo',
    add_card_text: 'Add a recent photo!',
  },
  edits_section: {
    title: 'Cupid’s Edits',
    description:
      'Cupid is creating edits that celebrate your love. Check them out here soon!',
  },
  onboarding_guest: {
    title: 'has invited you!',
    description:
      'asks you to join their album celebrating love so you can view and add memories together.',
    button_text: 'Join the album now',
    permission_denied_text: "You don't have permission to access this album",
    permission_denied_snackbar:
      'Please sign in with an account that has access to this album',
    logged_out_text: 'Please sign in to continue',
  },
  bottom_sheet: {
    preview_title: 'Photo details',
    before_after_title: "Cupid's Edits",
  },
  edit_name: {
    title: TITLE,
    input_title: INPUT_TITLE,
    placeholder: INPUT_PLACEHOLDER,
    warning_message: WARNING_MESSAGE,
    button_text: BUTTON_TEXT,
    characters_limit: CHARACTERS_LIMIT,
  },
  backgrounds: {
    start: BACKGROUND_START,
    create: BACKGROUND_CREATE,
    invite: BACKGROUND_INVITE,
    default_background: BACKGROUND_START,
  },
  animations: {
    cupidAnimationSrc: CUPID_ANIMATION_URL,
    createAnimationSrc: CREATE_ANIMATION,
    inviteAnimationSrc: INVITE_ANIMATION,
    onboardingAnimationsLeftSrc: ONBOARDING_ANIMATIONS.left,
    onboardingAnimationsRightSrc: ONBOARDING_ANIMATIONS.right,
    onboardingAnimationsTopSrc: ONBOARDING_ANIMATIONS.top,
  },
  stack_images: IMAGES,
  tooltips: [
    "See your album and check out Cupid's edits",
    'Invite more people',
  ],
  full_storage_popup: {
    title: "You're almost out of storage",
    text: "You're running low on space. Make some space for your favorite memories.",
    main_action_title: 'Upgrade',
    secondary_action_title: 'Choose files to delete',
    primary_action_deeplink: PAYWALL_DEEPLINK,
    secondary_action_deeplink: MANAGE_FILES_DEEPLINK,
  },
  generation_count: 8,
  photo_whatsapp_share_enabled: true,
  landing: {
    background_animation: LANDING_BACKGROUND.valentine, // TODO: get this depending on the album type
    title: LANDING_TITLE,
    description: DESCRIPTION,
    album_selector_title: ALBUM_SELECTOR_TITLE,
    create_button_title: CREATE_BUTTON_TITLE,
  },
  landing_album_types: [
    {
      name: 'Valentine',
      image_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/e462bc83-b5df-481c-8dcf-9291c3a8c865.png',
      type: 'valentine',
      order: 5,
    },
    {
      name: 'Galentine',
      image_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/2d7cfdad-87b6-48bd-bf96-b1e3de83672d.png',
      type: 'galentine',
      order: 4,
    },
    {
      name: 'Ramadan',
      image_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/95a1000d-644b-4967-88e9-64de71c385c6.png',
      type: 'ramadan',
      order: 2,
    },
    {
      name: 'Easter',
      image_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/897b6f63-8f47-4ca6-9a12-2e267f5f9170.png',
      type: 'easter',
      order: 3,
    },
    {
      name: 'Birthday',
      image_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/95a1000d-644b-4967-88e9-64de71c385c6.png',
      type: 'birthday',
      order: 1,
    },
  ],
  landing_backgrounds: [
    {
      name: 'valentine',
      background_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/e462bc83-b5df-481c-8dcf-9291c3a8c865.png',
      polaroid_1_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/48cf7567-2712-491f-9685-529cbe3462bd.png',
      polaroid_2_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/6ccb9038-eb32-44ef-a6b3-5bb18b7e3378.png',
      polaroid_3_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/732a4fb3-c313-4ffb-9cb2-29297b50ffd3.png',
    },
    {
      name: 'galentine',
      background_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/2d7cfdad-87b6-48bd-bf96-b1e3de83672d.png',
      polaroid_1_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/732a4fb3-c313-4ffb-9cb2-29297b50ffd3.png',
      polaroid_2_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/6ccb9038-eb32-44ef-a6b3-5bb18b7e3378.png',
      polaroid_3_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/48cf7567-2712-491f-9685-529cbe3462bd.png',
    },
    {
      name: 'birthday',
      background_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/c3d3c44e-e54f-41f0-9ffb-fd166f9fe295.png',
      polaroid_1_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/9c0e0234-8808-49dc-92bb-ed185e916ef9.png',
      polaroid_2_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/11ca50cb-6244-42f0-a3e1-c2590336b570.png',
      polaroid_3_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/5c484141-3d5c-4f41-b5a2-ef744ee4a7c5.png',
    },
    {
      name: 'ramadan',
      background_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/1d2ae739-b6c6-4d4e-a4b5-424741f50e83.png',
      polaroid_1_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/fa782d77-0ef6-4d8f-ba7d-9a0364cf64f8.png',
      polaroid_2_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/4844c024-d9c6-4a99-8270-bc5d853f7024.png',
      polaroid_3_url:
        'https://cdn-cms-uploads.picsart.com/cms-uploads/a56728b5-fa3a-4059-b413-2dd21e8ecf21.png',
    },
  ],
  landing_title: 'Choose an album type',
  landing_description:
    'Select a type of album to get started. You can always create more albums later.',
  templates: mockValentineTemplateIds,
  // ai_filters: {
  //   free_filter_count: MAX_AI_FILTERS,
  //   free: [
  //     { id: 'skiing', name: 'Skiing', previewUrl: '' },
  //     { id: 'surfing', name: 'Surfing', previewUrl: '' },
  //     { id: 'hiking', name: 'Hiking', previewUrl: '' },
  //     { id: 'scuba_diving', name: 'Scuba Diving', previewUrl: '' },
  //     { id: 'mountain_retreat', name: 'Mountain Retreat', previewUrl: '' },
  //   ],
  //   paid: [
  //     { id: 'skiing', name: 'Skiing', previewUrl },
  //     { id: 'surfing', name: 'Surfing', previewUrl },
  //     { id: 'hiking', name: 'Hiking', previewUrl },
  //     { id: 'scuba_diving', name: 'Scuba Diving', previewUrl },
  //     { id: 'mountain_retreat', name: 'Mountain Retreat', previewUrl },
  //     { id: 'tropical_beach', name: 'Tropical Beach', previewUrl },
  //     { id: 'drinking_tea', name: 'Drinking Tea', previewUrl },
  //     { id: 'discovering_medicine', name: 'Discovering Medicine', previewUrl },
  //     {
  //       id: 'speaking_at_conference',
  //       name: 'Speaking at Conference',
  //       previewUrl,
  //     },
  //     { id: 'buying_car', name: 'Buying Car', previewUrl },
  //     { id: 'moving_house', name: 'Moving House', previewUrl },
  //     { id: 'working_remotely', name: 'Working Remotely', previewUrl },
  //   ],
  //   loading: {
  //     title: 'The effect is being applied',
  //     subtitle: 'Just a few more moments',
  //   },
  //   success_snackbar_message: GENERATION_SUCCESSFUL,
  // },
  animate_me: {
    thumbnail_url: ANIMATE_ME_THUMBNAIL_URL,
    name: ANIMATE_ME,
    webhook_id_paid: ANIMATE_WEBHOOK_ID,
    webhook_id_free: ANIMATE_WEBHOOK_ID_FREE,
  },
};

const SOURCE_REMOTE_SETTINGS_CONFIG = {
  shared_album_miniapp_config: DEFAULT_SETTINGS,
};

// The verified original prototype rail uses the selected photo as its preview.
const originalPhoto='./media/albums-filters.png';
export const REMOTE_SETTINGS_CONFIG={shared_album_miniapp_config:{...SOURCE_REMOTE_SETTINGS_CONFIG.shared_album_miniapp_config,
 photo_whatsapp_share_enabled:false,
 ai_filters:{free_filter_count:3,free:[],paid:[
  {id:'all-about-me',name:'All about me',previewUrl:'./media/effect-all-about-me.png'},
  {id:'retro-dance',name:'Retro Dance',previewUrl:'./media/effect-retro-dance.png'},
  {id:'cake-cutie',name:'Cake Cutie',previewUrl:'./media/effect-cake-cutie.png'},
  {id:'master-cake',name:'Master Cake',previewUrl:'./media/effect-master-cake.png'},
  {id:'bday-glow',name:'Bday Glow',previewUrl:'./media/effect-bday-glow.png'}],
  loading:{title:'Your edit is being generated',subtitle:'Just a few moments'},success_snackbar_message:'Your edit is ready'},
 animate_me:{thumbnail_url:originalPhoto,name:'Animate me',webhook_id_paid:'',webhook_id_free:''}
}};
