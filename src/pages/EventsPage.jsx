import { useContext, useState } from 'react';
import { Checkbox, Field, Heading, Input, SimpleGrid, Skeleton, Stack, Text, Wrap } from '@chakra-ui/react';
import { EventsContext } from '../context/EventsContext';
import { EventCard } from '../components/EventCard';
import { getCategoryNames } from '../utils/eventHelpers';

export const EventsPage = () => {
    const { events, categories, isLoading, hasError } = useContext(EventsContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);

    const toggleCategory = (id) => {
        if (selectedCategoryIds.includes(id)) {
            setSelectedCategoryIds(selectedCategoryIds.filter((categoryId) => categoryId !== id));
        } else {
            setSelectedCategoryIds([...selectedCategoryIds, id]);
        }
    };

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm.trim().toLowerCase());
        const matchesCategory =
            selectedCategoryIds.length === 0 || event.categoryIds.some((id) => selectedCategoryIds.includes(id));
        return matchesSearch && matchesCategory;
    });

    return (
        <Stack gap={6}>
            <Heading as="h1" size="2xl">
                Events
            </Heading>

            <Field.Root>
                <Field.Label>Search events</Field.Label>
                <Input
                    placeholder="Search by title"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </Field.Root>

            <Wrap gap={4} aria-label="Filter by category">
                {categories.map((category) => (
                    <Checkbox.Root
                        key={category.id}
                        checked={selectedCategoryIds.includes(category.id)}
                        onCheckedChange={() => toggleCategory(category.id)}
                    >
                        <Checkbox.HiddenInput />
                        <Checkbox.Control />
                        <Checkbox.Label>{category.name}</Checkbox.Label>
                    </Checkbox.Root>
                ))}
            </Wrap>

            {hasError && <Text color="red.500">Could not load the events. Is the server running?</Text>}

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                {isLoading
                    ? [1, 2, 3].map((number) => <Skeleton key={number} h="380px" borderRadius="md" />)
                    : filteredEvents.map((event) => (
                          <EventCard
                              key={event.id}
                              event={event}
                              categoryNames={getCategoryNames(event.categoryIds, categories)}
                          />
                      ))}
            </SimpleGrid>

            {!isLoading && !hasError && filteredEvents.length === 0 && <Text>No events found.</Text>}
        </Stack>
    );
};
