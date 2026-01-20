import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Grid from '@mui/material/Grid'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'

export let OuterBox = styled(Box)({
    border: '1px solid grey',
    minHeight: '250px',
})

export let InnerBox = styled(Box)({
    backgroundColor: '#1E4A28',
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    padding: '10px'
})


const ApplicantDetails = () => {
    const apiURL = 'https://api.countrystatecity.in/v1';
    const apiKey = 'a5272ab053af045a3ff278cf1d9bf12a176a5531e1684a1d6633920dd9bc70d2'

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);


    const [selectedCountry,setSelectedCountry] = useState("");
    const [selectedState,setSelectedState] = useState("");
    const [selectedCity,setSelectedCity] = useState("");
    
    const [gender,setGender] = useState("");

    useEffect(()=>{
        fetch(`${apiURL}/countries`,{
            headers:{
                "X-CSCAPI-KEY":apiKey
            }
        })
        .then((res)=>{
            try{
                return res.json();
            }catch(error){
                console.error('Failed to parse JSON:',error)
            }
        })
        .then((data)=>setCountries(data))
        .catch((err)=>console.log('Error Fetching Countries:',err))
    },[])


    useEffect(()=>{
        if(selectedCountry){
            fetch(`${apiURL}/countries/${selectedCountry}/states`,{
            headers:{
                "X-CSCAPI-KEY":apiKey
            }
        })
        .then((res)=>{
            try{
                return res.json();
            }catch(error){
                console.error('Failed to parse json :',error)
            }
        })
        .then((data)=>setStates(data))
        .catch((err)=>console.error('Error Fetching States:',err))
        }
    },[selectedCountry])

    useEffect(()=>{
        if(selectedCountry && selectedState){
            fetch(`${apiURL}/countries/${selectedCountry}/states/${selectedState}/cities`,{
            headers:{
                "X-CSCAPI-KEY":apiKey
            }
        })
        .then((res)=>{
            try{
                return res.json();
            }catch(error){
                console.error('Failed to parse json :',error)
            }
        })
        .then((data)=>setCities(data))
        .catch((err)=>console.error('Error Fetching Districts:',err))
        }
    },[selectedCountry,selectedState])



    return (
        <Container sx={{my:2}}>
            <OuterBox>
                <InnerBox>
                    <Typography variant='h5'>Application Form</Typography>
                </InnerBox>
                <Grid container spacing={4} sx={{ p: 5 }}>
                    <Grid size={3}>
                        <TextField label='Name' fullWidth/>
                    </Grid>
                    <Grid size={3}>
                        <TextField label='Phone' type='number' fullWidth/>
                    </Grid>
                    <Grid size={3}>
                        <TextField label='Email' fullWidth/>
                    </Grid>
                    <Grid size={3}>
                        <FormControl fullWidth>
                            <InputLabel id='gender'>Gender</InputLabel>
                            <Select
                                labelId='gender'
                                value={gender}
                                onChange={(e)=>setGender(e.target.value)}
                            >
                                <MenuItem value='Male'>Male</MenuItem>
                                <MenuItem value='Female'>Female</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={3}>
                        <TextField label='Date of Birth' type='date' InputLabelProps={{shrink:true}} fullWidth/>
                    </Grid>
                    <Grid size={3}>
                        <FormControl fullWidth>
                            <InputLabel id='country'>Country</InputLabel>
                            <Select
                                labelId='country'
                                value={selectedCountry}
                                onChange={(e)=>setSelectedCountry(e.target.value)}
                            >
                            {countries.map((country)=>(
                                <MenuItem key={country.iso2} value={country.iso2}>
                                    {country.name}
                                </MenuItem>
                            ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={3}>
                        <FormControl fullWidth disabled={!selectedCountry}>
                            <InputLabel id='state'>State</InputLabel>
                            <Select 
                                labelId='state'
                                value={selectedState}
                                onChange={(e)=>setSelectedState(e.target.value)}
                            >
                            {states.map((state)=>(
                                <MenuItem key={state.iso2} value={state.iso2}>
                                    {state.name}
                                </MenuItem>
                            ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={3}>
                        <FormControl fullWidth disabled={!selectedState}>
                            <InputLabel id='district'>District</InputLabel>
                            <Select 
                                labelId='district'
                                value={selectedCity}
                                onChange={(e)=>setSelectedCity(e.target.value)}
                            >
                            {cities.map((city)=>(
                                <MenuItem key={city.id} value={city.name}>
                                    {city.name}
                                </MenuItem>
                            ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={3}>
                        <TextField label='City' fullWidth/>
                    </Grid>
                    <Grid size={3}>
                        <TextField label='Pincode' type='number' fullWidth/>
                    </Grid>
                </Grid>
            </OuterBox>
        </Container>
    )
}

export default ApplicantDetails