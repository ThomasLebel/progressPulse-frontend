import Sheet from "../Sheet";
import SheetActions from "../SheetActions";

interface ConfirmSheetProps {
  isOpen: boolean;
  /** La question : « Arrêter la séance ? ». */
  title: string;
  /** Ce qui sera perdu ou gardé. */
  text: string;
  cancelLabel?: string;
  confirmLabel: string;
  /** Pastille rouge avec une croix. Sinon, verte avec une coche. */
  isDanger?: boolean;
  /** Bloque la popup pendant l'appel au serveur. */
  isLoading?: boolean;
  onClose: () => void;
  /** Ne ferme pas la popup : à l'appelant de le faire. */
  onConfirm: () => void;
}

/** Confirmation, sur le modèle de l'écran `SeanceArret`. */
export default function ConfirmSheet({
  isOpen,
  title,
  text,
  cancelLabel,
  confirmLabel,
  isDanger,
  isLoading,
  onClose,
  onConfirm,
}: ConfirmSheetProps) {
  return (
    <Sheet
      isOpen={isOpen}
      isDismissable={!isLoading}
      title={title}
      text={text}
      onClose={onClose}
      actions={
        <SheetActions
          cancelLabel={cancelLabel}
          isCancelDisabled={isLoading}
          onCancel={onClose}
          submit={{
            label: confirmLabel,
            icon: isDanger ? "fermer" : "valider",
            isDanger,
            isDisabled: isLoading,
            onPress: onConfirm,
          }}
        />
      }
    />
  );
}
