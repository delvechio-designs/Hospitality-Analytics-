"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { SharedService } from "@/services/shared.service";
import * as _ from 'lodash';
import LoaderComponent from "../common/LoaderComponent";
import { showToast } from "../common/toast";

interface ConfirmDeleteObject {
  open: boolean;
  dialogData: any;
  onClose: () => void;
  onDelete: () => void;
}

const ConfirmDelete: React.FC<ConfirmDeleteObject> = ({
  open,
  dialogData,
  onClose,
  onDelete,
}) => {
  const [isLoading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Reset form data when the dialog is opened
    setSubmitted(false)
    setLoading(false);
  }, [dialogData]);


  const handleSubmit = (e: any) => {
    setSubmitted(true)
    SharedService.prototype.delete(`${dialogData.page}/${dialogData.data[dialogData.primaryKey]}`).then(res=>{
      onDelete()
      onClose()
      setSubmitted(false)
    }).catch((error) => {
      setLoading(false)
      setSubmitted(false)
      showToast(error.data?.message || error.data.error?.message, 'error')
    });
  };

  if (isLoading){
    return (
      <Dialog open={open} maxWidth="lg" fullWidth>
        <div className="p-4">
          <LoaderComponent />
        </div>
      </Dialog>
    );
  }
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Grid container justifyContent="space-between" alignItems="center">
          <Typography component={'h5'} variant={'h6'} className="mb-0">
            {dialogData?.title || "Delete"}
          </Typography>
          <IconButton className="p-0" onClick={onClose}>
            <ClearIcon />
          </IconButton>
        </Grid>
      </DialogTitle>
      <DialogContent className="p-4 py-5 border-top border-bottom">
        {
            !dialogData?.disableArchive &&
            <p className="mb-0">{dialogData?.message}</p>
        }
        {
            dialogData?.disableArchive &&
            <p className="alert alert-warning mb-0">{dialogData?.message}</p>
        }
      </DialogContent>
      {
        !dialogData?.disableArchive &&
        <DialogActions className="p-3 px-4">
          <Button
            variant="contained"
            onClick={onClose}
            color="inherit"
            className="button-custom"
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitted}
            color="error"
            className="button-custom ms-3"
          >
            {dialogData.action=='archive' ? 'Archive' : 'Delete'}
          </Button>
        </DialogActions>
      }
    </Dialog>
  );
};

export default ConfirmDelete;
