import { Box, Card, CardContent, CardMedia, Grid, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";

const Employee = () => {
  var [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setData(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <Grid container spacing={2} sx={{marginTop:2}}>
        {data.map((value, index) => {
          return (
            <Grid size={4} key={index}>
              <Card variant="outlined">
                <CardMedia
                  sx={{ height: 250 }}
                  image="https://cdn-icons-png.flaticon.com/512/4288/4288270.png"
                  title="employee"
                />
                <CardContent>
                  <Typography variant="h5" component="div">
                    ID:{value.id}
                  </Typography>
                  <Typography variant="h5" component="div">
                    {value.name}
                  </Typography>
                  <Typography variant="h5" component="div">
                    {value.email}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
};

export default Employee;
