import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Box, Container } from '@chakra-ui/react';
import { Toaster } from './ui/toaster';

export const Root = () => {
    return (
        <Box minH="100vh">
            <Navigation />
            <Container maxW="6xl" py={6}>
                <Outlet />
            </Container>
            <Toaster />
        </Box>
    );
};
