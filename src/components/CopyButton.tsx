

interface CopyButtonProps {
  text: string;
}export function CopyButton({text}: CopyButtonProps) {
  return (
    
    <button type="button" className="copyButton" onClick={() =>navigator.clipboard.writeText(text)}>Kopiér</button>
  );
}
