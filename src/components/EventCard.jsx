import { Link as RouterLink } from 'react-router-dom';
import { Badge, Card, Heading, Image, LinkBox, LinkOverlay, Text, Wrap } from '@chakra-ui/react';
import { formatDateTime } from '../utils/eventHelpers';

export const EventCard = ({ event, categoryNames }) => {
    return (
        <LinkBox as={Card.Root} overflow="hidden" _hover={{ shadow: 'lg' }}>
            <Image src={event.image} alt={event.title} h="200px" objectFit="cover" />
            <Card.Body gap={2}>
                <Heading as="h2" size="md">
                    <LinkOverlay asChild>
                        <RouterLink to={`/event/${event.id}`}>{event.title}</RouterLink>
                    </LinkOverlay>
                </Heading>
                <Text>{event.description}</Text>
                <Text fontSize="sm">Start: {formatDateTime(event.startTime)}</Text>
                <Text fontSize="sm">End: {formatDateTime(event.endTime)}</Text>
                <Wrap gap={1}>
                    {categoryNames.map((name) => (
                        <Badge key={name} colorPalette="teal">
                            {name}
                        </Badge>
                    ))}
                </Wrap>
            </Card.Body>
        </LinkBox>
    );
};
