import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'

const Form = () => {
    var[input,setInput] = useState({})
    const inputHandler = (e)=>{
        setInput({...input,[e.target.name]:e.target.value})
        console.log(input)
    }
  return (
    <div style={{paddingLeft:420}}>
    <Box component="form"  sx={{ padding:2,backgroundColor:"white",boxShadow:3,marginTop:2,width:400,display:'flex',alignContent:'center'}}>
      <div>
    <Typography variant='h3'sx={{color:"black"}}>Employee Form</Typography>
      <TextField
      fullWidth
          margin='normal'
          label="Name"
          variant='outlined'
          name='fname'
          onChange={inputHandler}
        />
        <TextField
        fullWidth
          margin='normal'
          label="Designation"
          variant='outlined'
          name='designation'
          onChange={inputHandler}
        />
        <TextField
        fullWidth
          margin='normal'
          label="Location "
          variant='outlined'
          name='location'
          onChange={inputHandler}
        />
        <TextField
        fullWidth
          margin='normal'
          label="Salary"
          variant='outlined'
          name='salary'
          onChange={inputHandler}
        />
        <Button variant='contained'>submit</Button>
      </div>
    </Box>
    </div>
  )
}

export default Form
