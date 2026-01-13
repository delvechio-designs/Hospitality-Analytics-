"use client";
import { Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import React from 'react';

interface BreadcrumbItem {
  label: string;
  link: string;
}

const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const currentPath = window.location.pathname
  const router= useRouter()
  return (
    <nav aria-label="breadcrumb pl2">
      <ol className="breadcrumb">
        {items.map((item, index) => (
          <li key={index} className="breadcrumb-item">
            {currentPath !== item.link ?
              <Typography component={'a'} color='primary' role='button' onClick={()=>router.push('/settings')}>{item.label}</Typography> : <Typography component={'span'}>{item.label}</Typography>
            }
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
