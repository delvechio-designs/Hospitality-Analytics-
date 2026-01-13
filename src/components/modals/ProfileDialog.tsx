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

interface ProfileObject {
  open: boolean;
  dialogData: any;
  onClose: () => void;
}

const ProfileDialog: React.FC<ProfileObject> = ({
  open,
  dialogData,
  onClose,
}) => {
  const sharedService = SharedService.prototype;
  const table = sharedService.tenantTable;
  const [isLoading, setLoading] = useState(true);
  const [tableData, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<any[]>([]);
  useEffect(() => {
    // Reset form data when the dialog is opened
    if (dialogData && open) {
      getTableData()
      generateTable()
    }
  }, [dialogData, open]);

  const getTableData = () => {
    if (!table?.crud_get_enabled) {
      return
    }
    setLoading(true)
    let paramValue: any = {}
    paramValue["pagination"] = { "page_size": 1, "page_num": 1 }
    let params: any = {
      taql: JSON.stringify(paramValue)
    }
    sharedService.get(`${table.name}`, params).then((res) => {
      setData(res.data);
      setLoading(false)
    }).catch((error) => {
      setLoading(false)
      showToast(error.data?.message || error.data.error?.message, 'error')
    });
  }

  const generateTable = () => {
    let columnDetails: any[] = []
    let cols=['name','email','lastname','phonenumber']
    for (let key of Object.keys(table.external_fields)) {
      if (!(table.external_fields[key]?.session ||
        table.external_fields[key]?.primary ||
        key == 'password'
      ) && cols.includes(key.toLowerCase())) {
        let formItem = {
          key: key, name:
            table.external_fields[key]?.display_name ||
            table.external_fields[key]?.name,
          type: table.external_fields[key]?.data_type
        }
        columnDetails.push(formItem)
      }
    }
    setColumns(columnDetails)
  }

  if (isLoading) {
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
            User profile
          </Typography>
          <IconButton className="p-0" onClick={onClose}>
            <ClearIcon />
          </IconButton>
        </Grid>
      </DialogTitle>
      <DialogContent className="p-4 py-5 border-top border-bottom">
        {
          tableData.map((el, index) => (
            <div key={index} className="row mb-3">
              {
                columns.filter(col => col.key !== "customization" && col.key !== "isactive" && col.key !== "address").map((col, cindex) => (
                  <Typography component={'div'} variant={'subtitle1'} key={cindex} className="mb-2">
                    <strong>{col.name}: &nbsp;&nbsp;&nbsp;</strong>
                    {
                      !col.reference &&
                      <>
                        {
                          col.type === 'number' &&
                          <>
                            {el[col.key]}
                          </>
                        }
                        {
                          (col.type === 'date' || col.type === 'datetime') &&
                          <>
                            {sharedService.showDate(el[col.key])}
                          </>
                        }
                        {
                          !(col.type === 'number' || col.type === 'date' || col.type === 'datetime') &&
                          <>
                            {(el[col.key])}
                          </>
                        }
                      </>
                    }
                  </Typography>
                ))
              }
            </div>
          ))
        }
      </DialogContent>
    </Dialog>
  );
};

export default ProfileDialog;
