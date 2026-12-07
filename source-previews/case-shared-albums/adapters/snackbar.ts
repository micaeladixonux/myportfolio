export default function showSnackbar({message}:{message:string}){window.dispatchEvent(new CustomEvent('album-toast',{detail:message}))}
