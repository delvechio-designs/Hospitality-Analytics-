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
import * as _ from 'lodash';
import LoaderComponent from "../common/LoaderComponent";

interface PreviewObject {
  open: boolean;
  dialogData: any;
  onClose: () => void;
}

const PreviewTemplate: React.FC<PreviewObject> = ({
  open,
  dialogData,
  onClose,
}) => {
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    // Reset form data when the dialog is opened
    setLoading(false);
  }, [dialogData]);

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
        <div className="modal-body mb-3 p-md-4 p-sm-2">
            <div className="w-100 card custom-card p-1">
                <iframe srcDoc = {dialogData?.data?.template} style={{height:'60vh',minHeight:'400px'}}></iframe>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewTemplate;
