import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import FormUserinput from "../toform/FormUserInput";
import CheckboxLink from "../main/CheckboxLink";
import SpinnerButton from "../main/SpinnerButton";
import axios from "../../api/axios";

const emptyPrix = { prix_name: "", information: "", isActiv: true };

function GrandPrixDialog({ open, isEdit, prix, handleClose, onSaved }) {
  const [values, setValues] = useState(emptyPrix);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setValues(isEdit && prix ? { ...prix } : emptyPrix);
      setErrors({});
    }
  }, [open, isEdit, prix]);

  const onChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const onChangeActive = (e) => {
    setValues({ ...values, isActiv: e.target.checked });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const { data } = isEdit
        ? await axios.put(`/api/grandprixes/${prix.id}`, values)
        : await axios.post("/api/grandprixes", values);
      setLoading(false);
      await onSaved(data.prix);
      handleClose();
    } catch (error) {
      setLoading(false);
      setErrors(error.response?.data?.errors ?? {});
    }
  };

  return (
    <Dialog
      open={open}
      disableScrollLock
      onClose={handleClose}
      maxWidth={false}
      sx={{ "& .MuiDialog-paper": { width: { xs: "92vw", sm: "45vw" } } }}
      PaperProps={{ component: "form", onSubmit: handleSubmit }}
    >
      <DialogTitle sx={{ m: 5, p: 2, height: 10 }}>
        {isEdit ? "Edytuj nagrodę" : "Nowa nagroda"}
      </DialogTitle>
      <IconButton
        onClick={handleClose}
        sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <FormUserinput
          name="prix_name"
          type="text"
          placeholder="Nazwa nagrody"
          required
          value={values.prix_name}
          onChange={onChange}
          disabled={loading}
          error={errors.prix_name}
        />
        <FormUserinput
          name="information"
          type="text"
          placeholder="Informacje"
          value={values.information}
          onChange={onChange}
          disabled={loading}
          error={errors.information}
        />
        {isEdit && (
          <CheckboxLink
            name="isActiv"
            description="Nagroda aktywna"
            checked={Boolean(values.isActiv)}
            onChange={onChangeActive}
            disabled={loading}
          />
        )}
      </DialogContent>
      <DialogActions>
        <SpinnerButton disabled={loading} text={isEdit ? "Zapisz" : "Dodaj"} type="submit" />
      </DialogActions>
    </Dialog>
  );
}

export default GrandPrixDialog;
