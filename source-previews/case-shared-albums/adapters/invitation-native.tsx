import React,{useState} from 'react';
import {createUseStyles} from 'react-jss';
import {BottomSheet} from '@picsart/design-system/components/BottomSheet';
import {Text,TextElementTypes} from '@picsart/design-system/components/Text';
import {Button,ButtonSizeMD,ButtonVariants} from '@picsart/design-system/components/Button';
import {Divider} from '@picsart/design-system/components/Divider';
import {IconSendOutline} from '@picsart/design-system/foundation/icons/IconSendOutline';
import {IconLink} from '@picsart/design-system/foundation/icons/IconLink';
import {IconCross} from '@picsart/design-system/foundation/icons/IconCross';
import {TextColors,ControlBorderColors,SecondaryColors} from '@picsart/design-system/foundation/colors';
import {TypographyT4,TypographyT6,TypographyT3} from '@picsart/design-system/foundation/typography';
import {FontWeights} from '@picsart/design-system/foundation/fonts';
import {Spacings} from '@picsart/design-system/foundation/spacings';
import {CornerRadius} from '@picsart/design-system/foundation/cornerRadius';
import {scrollbar} from '@picsart/design-system/foundation/styleHelpers';
const useStyles = createUseStyles({
  root: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: Spacings.s16,
    width: 520,
    minHeight: 322,
    maxWidth: '100%',
    maxHeight: '100%',
    '@media screen and (max-width: 768px)': {
      width: 420
    },
    '@media screen and (max-width: 568px)': {
      width: '100%'
    }
  },
  disabled: {
    pointerEvents: 'none'
  },
  shareWithWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: Spacings.s8
  },
  shareFileWrapper: {
    width: '100%'
  },
  inputWrapper: {
    display: 'flex',
    gap: Spacings.s8
  },
  inputLabel: {
    display: 'block',
    marginBottom: Spacings.s8
  },
  chipWrapper: {
    flexGrow: 1,
    minWidth: 0,
    position: 'relative'
  },
  sendButton: {
    flexShrink: 0
  },
  invitedWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: Spacings.s8,
    width: '100%'
  },
  invitedMembers: Object.assign(Object.assign({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: Spacings.s8,
    width: '100%',
    maxHeight: 100,
    overflow: 'hidden auto'
  }, scrollbar()), {}, {
    scrollBehavior: 'smooth',
    paddingBottom: Spacings.s4,
    paddingRight: Spacings.s4,
    '@media screen and (max-width: 768px)': {
      maxHeight: 130
    }
  }),
  generalAccessWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: Spacings.s8,
    width: '100%'
  },
  generalAccess: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacings.s16,
    '@media screen and (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'stretch'
    }
  },
  selectWrapper: {
    flexGrow: 0.8,
    maxWidth: '100%'
  },
  buttonStyle: {
    border: "2px solid ".concat(ControlBorderColors["default"])
  },
  tooltip: {
    maxWidth: '96vw'
  },
  botHint: {
    display: 'flex',
    alignItems: 'center',
    gap: Spacings.s8,
    marginTop: Spacings.s6,
    borderRadius: CornerRadius.r8,
    padding: Spacings.s8,
    backgroundColor: SecondaryColors.alpha.alpha10
  },
  botHintIcon: {
    flexShrink: 0,
    alignSelf: 'start'
  }
}, {
  name: 'invitation'
});

const Heading=({children}:any)=><Text elementType={TextElementTypes.H4} weight={FontWeights.medium} size={TypographyT4} color={TextColors.tint1}>{children}</Text>;
export default function Invitation({onClose}:any){
 const styles=useStyles(),[email,setEmail]=useState(''),[pending,setPending]=useState<string[]>([]),[role,setRole]=useState('Can edit'),[access,setAccess]=useState('Anyone with the link'),[copied,setCopied]=useState(false),[copyFallback,setCopyFallback]=useState(false);
 const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 const invite=()=>{if(valid){setPending(v=>[...v,email]);setEmail('')}};
 const link=new URL('./?chapter=contribute',location.href).href;
 const copy=async()=>{try{await navigator.clipboard.writeText(link);setCopied(true)}catch{setCopyFallback(true)}};
 return <BottomSheet isOpen onClose={onClose} snapPoints={[540]} header={<div className="picker-header"><Text size={TypographyT6} weight={FontWeights.bold}>Share with</Text><button onClick={onClose} aria-label="Close invitation"><IconCross/></button></div>}><div className={`${styles.root} invitation-native`}>
 <div className={styles.shareFileWrapper}><Heading>Invite new people</Heading><div className={styles.inputWrapper}><input aria-label="Add an email" type="email" placeholder="Add an email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')invite()}}/><select aria-label="Invitation permission" value={role} onChange={e=>setRole(e.target.value)}><option>Can edit</option><option>Can view</option></select><Button size={ButtonSizeMD} centerIcon={IconSendOutline} aria-label="Invite" isDisabled={!valid} onClick={invite}/></div></div>
 <Divider/><div className={styles.invitedWrapper}><Heading>People with access ({2+pending.length})</Heading><div className={styles.invitedMembers}>
 <div className="invitation-member"><img src="./media/memory-1.png" alt=""/><div><Text size={TypographyT4}>Alex (You)</Text><Text size={TypographyT3} color={TextColors.tint1}>Alex</Text></div><Text size={TypographyT4} color={TextColors.tint1}>Owner</Text></div>
 <div className="invitation-member"><img src="./media/memory-2.png" alt=""/><div><Text size={TypographyT4}>Jamie</Text><Text size={TypographyT3} color={TextColors.tint1}>Jamie</Text></div><Text size={TypographyT4} color={TextColors.tint1}>Can edit</Text></div>
 {pending.map(p=><div className="invitation-member" key={p}><span className="invitation-avatar">{p[0].toUpperCase()}</span><div><Text size={TypographyT4}>{p}</Text><Text size={TypographyT3} color={TextColors.tint1}>Pending</Text></div><Text size={TypographyT4} color={TextColors.tint1}>{role}</Text></div>)}
 </div></div><Divider/><div className={styles.generalAccessWrapper}><Heading>General access</Heading><div className={styles.generalAccess}><select aria-label="General access" value={access} onChange={e=>setAccess(e.target.value)}><option>Anyone with the link</option><option>Restricted</option></select><Button size={ButtonSizeMD} variant={ButtonVariants.Outline} startIcon={IconLink} isFullWidth onClick={copy}>{copied?'Link copied':'Copy link'}</Button>{copyFallback&&<input aria-label="Album preview link" readOnly value={link} onFocus={e=>e.target.select()}/>}</div></div>
 </div></BottomSheet>
}
