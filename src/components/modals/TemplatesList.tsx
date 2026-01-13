"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import * as _ from 'lodash';
import LoaderComponent from "../common/LoaderComponent";
import CrudTable from "../common/CrudTable";

interface PreviewObject {
  open: boolean;
  dialogData: any;
  onClose: () => void;
}

const TemplatesList: React.FC<PreviewObject> = ({
  open,
  dialogData,
  onClose,
}) => {
  const templateTable={
    "name": "gen_templates",
    "columns": [
      "id",
      "user_id",
      "name",
      "description",
      "template"
    ],
    "crud_get_enabled": true,
    "crud_post_enabled": false,
    "crud_delete_enabled": false,
    "crud_soft_delete_enabled": false,
    "crud_put_enabled": false,
    "external_fields": {
      "uuid": {
        "name": "uuid",
        "data_type": "guid",
        "required": true,
        "display": true,
        "options": {},
        "reference": {},
        "primary": true,
        "session": false,
        "soft_delete": {
          "configured": false
        },
        "alterable": false,
        "display_name": "Id",
        "default": "",
        "static": null
      },
      "id": {
        "name": "id",
        "data_type": "integer",
        "required": true,
        "display": true,
        "options": {},
        "reference": {},
        "primary": false,
        "session": true,
        "soft_delete": {
          "configured": false
        },
        "alterable": false,
        "display_name": "Id",
        "default": "",
        "static": null
      },
      "user_id": {
        "name": "user_id",
        "data_type": "string",
        "required": true,
        "display": true,
        "options": {},
        "reference": {
          "table": "user",
          "column": "id",
          "display": "name"
        },
        "primary": false,
        "session": true,
        "soft_delete": {
          "configured": false
        },
        "alterable": false,
        "display_name": "User Id",
        "default": "",
        "static": null
      },
      "name": {
        "name": "name",
        "data_type": "string",
        "required": true,
        "display": true,
        "options": {},
        "reference": {},
        "primary": false,
        "session": false,
        "soft_delete": {
          "configured": false
        },
        "alterable": true,
        "display_name": "Name",
        "default": "",
        "static": null
      },
    },
    "display_name": "Templates",
    "type": 1,
    "tenant": false,
    "member": false,
    "template": true
  }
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
      <DialogContent>
        <div className="modal-body mb-3 p-md-4 p-sm-2">
            <CrudTable table={templateTable} popup={true}/>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TemplatesList;
