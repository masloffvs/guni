import { Button, Dialog, TextField } from "console-ui";
import { useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (title: string) => Promise<boolean>;
}

export function CreateTask({ open, onClose, onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async () => {
    if (!title.trim() || pending) return;
    setPending(true);
    const ok = await onCreate(title.trim());
    setPending(false);
    if (!ok) return;
    setTitle("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Новая задача"
      footer={
        <>
          <Button variant="text" onClick={onClose}>Отмена</Button>
          <Button variant="filled" disabled={!title.trim() || pending} onClick={submit}>Создать</Button>
        </>
      }
    >
      <TextField
        label="Название"
        maxLength={200}
        data-autofocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
    </Dialog>
  );
}
