"use client";

import AdminConfiguration from "@/components/admin/Configuration";
import AdminOverview from "@/components/admin/Overview";
import { SharedService } from "@/services/shared.service";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 2 }}>
          <Typography component={"div"}>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const searchPage = searchParams?.get('page')
  const sharedService = SharedService.prototype;
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    router.push(`/admin?page=${newValue === 0 ? 'overview' : 'configuration'}`)
    setValue(newValue);
  };

  useEffect(() => {
    if(searchPage==='configuration'){
      setValue(1)
    }else(
      setValue(0)
    )
  },[searchPage])

  return (
    <>
      <div>
        <Box sx={{ width: "100%", mt: 0 }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              className="row mx-0"
              aria-label="basic tabs example"
            >
              <Tab
                className="col-6 px-0 mw-100"
                label="Overview"
                {...a11yProps(0)}
              />
              <Tab
                className="col-6 px-0 mw-100"
                label="Configuration"
                {...a11yProps(1)}
              />
            </Tabs>
          </Box>

          <CustomTabPanel value={value} index={0}>
            <AdminOverview></AdminOverview>
          </CustomTabPanel>

          <CustomTabPanel value={value} index={1}>
            <AdminConfiguration brandLogo={""}/>
          </CustomTabPanel>
        </Box>
      </div>
    </>
  );
}
