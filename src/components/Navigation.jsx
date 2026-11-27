import { useContext, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Flex, Link } from '@chakra-ui/react';
import { EventsContext, API_URL } from '../context/EventsContext';
import { EventForm } from './EventForm';
import { toaster } from './ui/toaster';

export const Navigation = () => {
    const { fetchData } = useContext(EventsContext);
    const [isFormOpen, setIsFormOpen] = useState(false);
    // true while the request is busy, so it cannot be sent twice
    const [isSaving, setIsSaving] = useState(false);

    const addEvent = async (newEvent) => {
        if (isSaving) return;
        setIsSaving(true);
        try {
            const response = await fetch(`${API_URL}/events`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newEvent),
            });
            if (!response.ok) throw new Error();
            toaster.create({ title: 'Event added', type: 'success' });
            setIsFormOpen(false);
            fetchData();
        } catch {
            toaster.create({ title: 'Could not add the event', type: 'error' });
        }
        setIsSaving(false);
    };

    return (
        <Box as="nav" borderBottomWidth="1px" px={4} py={3}>
            <Flex gap={4} align="center" wrap="wrap" maxW="6xl" mx="auto">
                <Link asChild fontWeight="bold">
                    <RouterLink to="/">Events</RouterLink>
                </Link>
                <Link asChild>
                    <RouterLink to="/about">About us</RouterLink>
                </Link>
                <Button ml="auto" size="sm" onClick={() => setIsFormOpen(true)}>
                    Add Event
                </Button>
            </Flex>

            <EventForm
                key={isFormOpen ? 'open' : 'closed'}
                title="Add event"
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={addEvent}
                isSaving={isSaving}
            />
        </Box>
    );
};
