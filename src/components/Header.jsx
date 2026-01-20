import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import React from 'react'

const Header = () => {
  return (
    <Box sx={{p:3}}>
        <Container>
            <Stack textAlign='center' gap={2}>
                <Typography variant='h4' color='success' fontWeight='bold'>
                    Incubation Centre
                </Typography>
                <Typography variant='subtitle2'>
                    Nurturing Innovation, Empowering Entrepreneurs
                </Typography>
            </Stack>
        </Container>
    </Box>
  )
}

export default Header