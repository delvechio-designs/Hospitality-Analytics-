"use client";
import React, { useEffect, useState } from 'react';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Grid,
  Slider,
  Typography,
  Tooltip,
} from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import DateRangePicker from '@wojtekmaj/react-daterange-picker';
import { DateRangePicker as DateRange } from 'react-date-range';
import { CalendarIcon } from '@mui/x-date-pickers';
import { cloneDeep } from 'lodash';
import { addDays } from 'date-fns';

interface FilterComponentProps {
  // Define your props if needed
  referenceFilterArray: any[],
  referenceTables: any,
  booleanFilterArray: any[],
  dateFilterArray: any[],
  numberFilterArray: any[],
  stringFilterArray: any[],
  customFilterValue: any | null,
  filterChange: (val: any) => void,
  queryFlag: any
  resetFilter: (val: any) => void,
}

const FilterComponent: React.FC<FilterComponentProps> = ({
  referenceFilterArray,
  referenceTables,
  booleanFilterArray,
  dateFilterArray,
  numberFilterArray,
  stringFilterArray,
  customFilterValue,
  queryFlag,
  resetFilter,
  filterChange
}) => {
  let slideTimer: any

  const optionsArray = [
    { name: 'All', value: 'all' }, { name: 'Yes', value: true }, { name: 'No', value: false }
  ]
  const [showFilter, setShowFilter] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isLoading, setLoading] = useState(true)
  const [valChange, setChange] = useState(true)
  const [filterValue, setFilterValue] = useState<any>({})
  const [openPanel,setOpenPanel]=useState('')
  
  //const [dateRange, setDateRange] = useState<DateRange<Date | null>>([null, null]);
  const [numberRange, setNumberRange] = useState<number[]>([0, 100]);

  const handleSearchChange = (event: any) => {
    setSearchValue(event.target.value);
  };

  const handleFilterChange = (event: any, key: string) => {
    customFilterValue[key] = event.target.value
    setChange(!valChange)
    setFilterValue(customFilterValue)
  };

  const checkDate = (event: any, key: string) => {
    customFilterValue[key] = [event.selection]
    customFilterValue[key][0].apply = true
    setChange(!valChange)
    setFilterValue(customFilterValue)
  };

  const handleClick = (key:string) => {
    customFilterValue[key].min = 0;
    customFilterValue[key].max = 0;
    setChange(!valChange)
  }
  useEffect(() => {
    if (!isLoading) {
      filterChange(filterValue)
    }
  }, [valChange])

  useEffect(() => {
    setFilterValue(customFilterValue)
    setLoading(false)
    
  }, [customFilterValue])

  const handleNumberRangeChange = (
    event: Event,
    newNumberRange: number | number[],
    key: string
  ) => {
    clearTimeout(slideTimer)
    slideTimer = setTimeout(() => {
      customFilterValue[key]['min'] = (newNumberRange as number[])[0]
      customFilterValue[key]['max'] = (newNumberRange as number[])[1]
      setChange(!valChange)
      setFilterValue(customFilterValue);
    }, 50);
  };

  function showDate(date: string | null) {
    if (date && new Date(date).valueOf()) {
      let formattedDate = new Date(date).toLocaleDateString('en-us', { month: 'short', day: 'numeric', year: 'numeric', })
      return formattedDate;
    }
    return ''
  }

  if (isLoading) { return <></> }

  return (

    <Grid container spacing={2} className="mb-3 mt-0 me-0 w-100" style={{ marginLeft: '-16px' }}>
      <Grid container spacing={2} className="mx-0" style={{ display: 'flex', flexDirection: 'row' }}>
        <Grid item>
          <Button
            variant="contained"
            className="button-custom"
            color="inherit"
            startIcon={<FilterAltIcon />}
            onClick={() => setShowFilter(!showFilter)}
          >
            Filter
          </Button>
        </Grid>
        <Grid item style={{ textAlign: 'right' }}>
          {queryFlag && (
            <Button
              variant="contained"
              className="button-custom"
              style={{ color: '#fff', width: '125px' }}
              color='error'
              onClick={resetFilter}
              disabled={!queryFlag}
            >
              <CancelRoundedIcon sx={{ color: '#ffff', marginRight: '10px' }} />
              Clear All
            </Button>
          )}
        </Grid>
      </Grid>

      {
        showFilter &&
        <>
          {
            booleanFilterArray.map((filter, index) => (
              <Grid item key={index} lg={2} xs={3}>
                <FormControl fullWidth variant="filled">
                  <InputLabel id="select-label">{filter.name}</InputLabel>
                  <Select
                    label={`Select ${filter.name}`}
                    value={filterValue[filter.key]}
                    onChange={(e) => handleFilterChange(e, filter.key)}
                  >
                    {
                      optionsArray?.map((opt: any, optInd: number) => (
                        <MenuItem key={optInd} value={opt.value}>
                          {opt.name}
                        </MenuItem>
                      ))
                    }
                  </Select>
                </FormControl>
              </Grid>
            ))
          }
          {
            referenceFilterArray.map((filter, index) => (
              <Grid item key={index} lg={2} xs={3}>
                <FormControl fullWidth variant="filled">
                  <InputLabel id="select-label">{filter.name}</InputLabel>
                  <Select
                    label={`Select ${filter.name}`}
                    value={filterValue[filter.key]}
                    onChange={(e) => handleFilterChange(e, filter.key)}
                  >
                    {
                      referenceTables[filter.reference?.table]?.map((opt: any, optInd: number) => (
                        <MenuItem key={optInd} value={opt[filter.reference?.column]}>
                          {opt[filter.reference?.display] || opt[filter.reference?.column]}
                        </MenuItem>
                      ))
                    }
                  </Select>
                </FormControl>
              </Grid>
            ))
          }
          {
            stringFilterArray.map((filter, index) => (
              <Grid item key={index} lg={2} xs={3}>
                <TextField
                  fullWidth
                  label={`Search ${filter.name}`}
                  type="search"
                  variant="filled"
                  value={filterValue[filter.key]}
                  onChange={(e) => handleFilterChange(e, filter.key)}
                />
              </Grid>
            ))
          }
          {dateFilterArray?.length > 0 &&
            <Grid item xs={12} className="d-flex flex-wrap">
            {
              dateFilterArray.map((filter, index) => (
                <Grid item key={index} xs={12} className="my-2">
                  <Tooltip title={filter.name}>
                    <Grid item key={index} lg={2} xs={3}>
                      <TextField
                        fullWidth
                        variant="filled"
                        type="text"
                        label={`Select ${filter.name}`}
                        onClick={() =>  {
                          setOpenPanel(openPanel==filter?.key ? '' : filter.key)
                        }}
                        InputProps={{
                          endAdornment: (
                            <CalendarIcon color="primary" />
                          ),
                          readOnly:true
                        }}
                        value={(filterValue[filter.key][0]['startDate'] && filterValue[filter.key][0]['endDate'] && filterValue[filter.key][0]['apply']) ? `${showDate(filterValue[filter.key][0]['startDate'])} - ${showDate(filterValue[filter.key][0]['endDate'])}` : ''}
                      />
                    </Grid>
                  </Tooltip>

                  {openPanel==filter?.key && (
                    <Typography component={'div'} className="w-100">
                      <DateRange 
                      onChange={(item:any) => {checkDate(item, filter.key)}}
                      moveRangeOnFirstSelection={false}
                      months={2}
                      ranges={filterValue[filter.key]}
                      direction="horizontal" />
                    </Typography>
                  )
                  } 
                </Grid>
              ))
            }
            </Grid>
        }
          {
            numberFilterArray.map((filter, index) => (
              <Grid item key={index} xs={12}>
                <Grid item lg={4} xs={6}>
                  <Typography id="number-range-slider" gutterBottom sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    {filter.name} Range: {filterValue[filter.key]['min']} - {filterValue[filter.key]['max']}
                    <Button className="button-custom" style={{ color: 'primary', cursor: 'pointer' }} onClick={(e)=>handleClick(filter.key)}>Reset</Button>
                  </Typography>
                  <Slider
                    value={[filterValue[filter.key]['min'], filterValue[filter.key]['max']]}
                    onChange={(e, val) => handleNumberRangeChange(e, val, filter.key)}
                    valueLabelDisplay="auto"
                    valueLabelFormat={(value) => value}
                    aria-labelledby="number-range-slider"
                    min={0}
                    max={100}
                  />
                </Grid>
              </Grid>
            ))
          }
        </>
      }
    </Grid>
  );
};

export default FilterComponent;
