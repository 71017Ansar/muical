"use client";
import React, { useState } from "react";
import { Container, Typography, List, ListItem, Box } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

export default function CalendarApp() {
  const [selectedDates, setSelectedDates] = useState([]);
  const [allDates, setAllDates] = useState([]);

  const handleDateChange = (newValue) => {
    if (!newValue) return;

    const formatted = newValue.format("YYYY MMM D, dddd");
    const month = newValue.format("YYYY MMM");

   
    const selectedMonthLastDay = dayjs(newValue).endOf("month").format("DD");

   
    let dates = [];
    for (let i = 1; i <= selectedMonthLastDay; i++) {
      const dateObj = dayjs(`${newValue.year()}-${newValue.month() + 1}-${i}`);
      dates.push(dateObj.format("YYYY MMM D, dddd"));
    }

    setAllDates(dates);

    
    if (!selectedDates.includes(formatted)) {
      setSelectedDates((prev) => [...prev, formatted]);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Calendar App
        </Typography>

       
        <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
          <DateCalendar onChange={handleDateChange} />
        </Box>

       
        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Selected Dates:
        </Typography>
        <List>
          {selectedDates.map((date, index) => (
            <ListItem key={index}>{date}</ListItem>
          ))}
        </List>

        
        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          All Dates of Selected Month:
        </Typography>
        <List>
          {allDates.map((date, index) => (
            <ListItem key={index}>{date}</ListItem>
          ))}
        </List>
      </Container>
    </LocalizationProvider>
  );
}
