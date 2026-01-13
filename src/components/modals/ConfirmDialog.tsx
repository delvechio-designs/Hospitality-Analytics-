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

interface ConfirmObject {
  open: boolean;
  dialogData: any;
  onClose: () => void;
  onConfirm: () => void;
}

const ConfirmDialog: React.FC<ConfirmObject> = ({
  open,
  dialogData,
  onClose,
  onConfirm,
}) => {
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    // Reset form data when the dialog is opened
    setLoading(false);
  }, [dialogData]);


  const handleSubmit = (e: any) => {
    onConfirm()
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
            {dialogData?.title || "Confirm"}
          </Typography>
          <IconButton className="p-0" onClick={onClose}>
            <ClearIcon />
          </IconButton>
        </Grid>
      </DialogTitle>
      <DialogContent className="p-4 py-5 border-top border-bottom">
        <p className="mb-0">{dialogData?.message}</p>
      </DialogContent>
      <DialogActions className="p-3 px-4">
        {
          dialogData.page!=='cancel-subscription' && 
          <Button
            variant="contained"
            onClick={onClose}
            color="inherit"
            className="button-custom"
          >
            Cancel
          </Button>
        } 
        <Button
          variant="contained"
          onClick={handleSubmit}
          color={(dialogData.action=='Delete' || dialogData.page=='cancel-subscription') ? 'error' : 'primary'}
          className="button-custom ms-3"
        >
          {dialogData.action || 'Confirm'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
