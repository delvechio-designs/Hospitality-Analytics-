'use client'

import { SharedService } from "@/services/shared.service";
import { List, ListItem, ListItemText } from "@mui/material";
import _ from "lodash";
import { useEffect, useState } from "react";
import CrudTable from "../common/CrudTable";
import LoaderComponent from "../common/LoaderComponent";
import './admin.css';

const TemplatesTable: React.FC<{}> = () => {
    const sharedService=SharedService.prototype
    const [tab,setTab]=useState<string>('email_config')
    const [isLoading,setLoading]=useState<any>(false)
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
      "crud_post_enabled": true,
      "crud_delete_enabled": true,
      "crud_soft_delete_enabled": false,
      "crud_put_enabled": true,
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
        "description": {
          "name": "description",
          "data_type": "string",
          "required": false,
          "display": true,
          "options": {},
          "reference": {},
          "primary": false,
          "session": false,
          "soft_delete": {
            "configured": false
          },
          "alterable": true,
          "display_name": "Description",
          "default": "",
          "static": null
        },
        "type": {
          "name": "type",
          "data_type": "string",
          "required": false,
          "display": true,
          "options": {
            "values":[
              "System",
              "UI Report"
            ]
          },
          "reference": {},
          "primary": false,
          "session": false,
          "soft_delete": {
            "configured": false
          },
          "alterable": false,
          "display_name": "Type",
          "default": "",
          "static": null
        },
        "template": {
          "name": "template",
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
          "display_name": "Template",
          "default": "",
          "static": null
        }
      },
      "display_name": "Templates",
      "type": 1,
      "tenant": false,
      "member": false,
      "template": true
    }
    useEffect(()=>{
    },[])

    const handleTabClick =(tab:string)=>{
        setTab(tab)
    } 

    if (isLoading) {
        return (
            <LoaderComponent/>
        );
    }
    return (
      <>
        <CrudTable table={templateTable}/>
      </>
    )
}

export default TemplatesTable;