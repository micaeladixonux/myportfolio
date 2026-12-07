export const openDriveChooser=async()=>window.dispatchEvent(new CustomEvent('album-picker',{detail:{mode:'cover'}}));
export const openInvitationMiniApp=async()=>window.dispatchEvent(new CustomEvent('album-invite'));
export const openCarouselMiniApp=async()=>{};
