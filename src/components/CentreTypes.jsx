import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { InnerBox, OuterBox } from './ApplicantDetails'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import Checkbox from '@mui/material/Checkbox'
import Radio from '@mui/material/Radio'
import { useEffect, useRef, useState } from 'react'
import RadioGroup from '@mui/material/RadioGroup'
import OwnForm from './OwnForm'
import RentForm from './RentForm'
import SellForm from './SellForm'
import CollaborationForm from './CollaborationForm'

const CentreTypes = () => {

    const [type,setType] = useState("");

    const ownRef = useRef(null);
    const rentRef = useRef(null);
    const sellRef = useRef(null);
    const collabRef = useRef(null);

    useEffect(()=>{
        if(type === 'Own' && ownRef.current){
            ownRef.current.scrollIntoView({behaviour:'smooth'})
        }
        if(type === 'Rent' && rentRef.current){
            rentRef.current.scrollIntoView({behaviour:'smooth'})
        }
        if(type === 'Sell' && sellRef.current){
            sellRef.current.scrollIntoView({behaviour:'smooth'})
        }
        if(type === 'Collaboration' && collabRef.current){
            collabRef.current.scrollIntoView({behaviour:'smooth'})
        }
    },[type])

    
  return (
    <Box sx={{my:4}}>
        <Container>
            <OuterBox>
                <InnerBox>
                    <Typography variant='h5'>Types of Centre</Typography>
                </InnerBox>
                <Grid container spacing={3} sx={{ p: 5 }}>
                    <Grid size={3}>
                        <InputLabel id='centre-types' required>Choose the Centre type</InputLabel>
                        <RadioGroup
                            id='centre-types'
                            value={type}
                            onChange={(e)=>setType(e.target.value)}
                        >
                            {['Own','Rent','Sell','Collaboration'].map((option)=>(
                                <FormControlLabel
                                    key={option}
                                    value={option}
                                    label={option}
                                    control={<Radio />}
                                />
                            ))}
                        </RadioGroup>  
                    </Grid>
                </Grid>
            </OuterBox>
        </Container>
        <Box sx={{ mt: 2}}>
            <div ref={ownRef}>{type === "Own" && <OwnForm />}</div>
            <div ref={rentRef}>{type === "Rent" && <RentForm />}</div>
            <div ref={sellRef}>{type === "Sell" && <SellForm />}</div>
            <div ref={collabRef}>{type === "Collaboration" && <CollaborationForm />}</div>
        </Box>
    </Box>
  )
}

export default CentreTypes