import { useContext, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Badge,
    Button,
    Dialog,
    Flex,
    Heading,
    Image,
    Portal,
    Skeleton,
    Stack,
    Text,
    Wrap,
} from '@chakra-ui/react';
import { EventsContext, API_URL } from '../context/EventsContext';
import { EventForm } from '../components/EventForm';
import { toaster } from '../components/ui/toaster';
import { formatDateTime, getCategoryNames } from '../utils/eventHelpers';

export const EventPage = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const { events, categories, isLoading, hasError, fetchData } = useContext(EventsContext);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    // true while a request is busy, so it cannot be sent twice
    const [isSaving, setIsSaving] = useState(false);

    const event = events.find((item) => String(item.id) === eventId);

    if (isLoading) {
        return <Skeleton h="400px" borderRadius="md" />;
    }

    if (!event && hasError) {
        return <Text color="red.500">Could not load the event. Is the server running?</Text>;
    }

    if (!event) {
        return <Text>Event not found.</Text>;
    }

    const updateEvent = async (changes) => {
        if (isSaving) return;
        setIsSaving(true);
        try {
            const response = await fetch(`${API_URL}/events/${event.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(changes),
            });
            if (!response.ok) throw new Error();
            toaster.create({ title: 'Event updated', type: 'success' });
            setIsEditOpen(false);
            fetchData();
        } catch {
            toaster.create({ title: 'Could not update the event', type: 'error' });
        }
        setIsSaving(false);
    };

    const deleteEvent = async () => {
        if (isSaving) return;
        setIsSaving(true);
        try {
            const response = await fetch(`${API_URL}/events/${event.id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error();
            toaster.create({ title: 'Event deleted', type: 'success' });
            await fetchData();
            navigate('/');
        } catch {
            toaster.create({ title: 'Could not delete the event', type: 'error' });
            setIsDeleteOpen(false);
        }
        setIsSaving(false);
    };

    return (
        <Stack gap={4}>
            <Image src={event.image} alt={event.title} maxH="400px" objectFit="cover" borderRadius="md" />
            <Heading as="h1" size="2xl">
                {event.title}
            </Heading>
            <Text>{event.description}</Text>
            <Text>Location: {event.location}</Text>
            <Text>Start: {formatDateTime(event.startTime)}</Text>
            <Text>End: {formatDateTime(event.endTime)}</Text>
            <Wrap gap={1}>
                {getCategoryNames(event.categoryIds, categories).map((name) => (
                    <Badge key={name} colorPalette="teal">
                        {name}
                    </Badge>
                ))}
            </Wrap>

            <Flex gap={3}>
                <Button onClick={() => setIsEditOpen(true)}>Edit Event</Button>
                <Button colorPalette="red" onClick={() => setIsDeleteOpen(true)}>
                    Delete Event
                </Button>
            </Flex>

            {/* "key" makes the form start fresh with the latest data each time it opens */}
            <EventForm
                key={isEditOpen ? 'open' : 'closed'}
                title="Edit event"
                event={event}
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                onSubmit={updateEvent}
                isSaving={isSaving}
            />

            <Dialog.Root role="alertdialog" open={isDeleteOpen} onOpenChange={(e) => setIsDeleteOpen(e.open)}>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Delete event?</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body>
                                <Text>Are you sure you want to delete &quot;{event.title}&quot;? This cannot be undone.</Text>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
                                    No, keep it
                                </Button>
                                <Button colorPalette="red" onClick={deleteEvent} loading={isSaving}>
                                    Yes, delete
                                </Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </Stack>
    );
};
