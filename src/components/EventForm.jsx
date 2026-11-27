import { useContext, useState } from 'react';
import { Button, Checkbox, Dialog, Field, Input, Portal, Stack, Text, Textarea, Wrap } from '@chakra-ui/react';
import { EventsContext } from '../context/EventsContext';
import { toInputValue } from '../utils/eventHelpers';

// One form for adding and editing. "event" is empty when adding.
export const EventForm = ({ title, isOpen, onClose, onSubmit, isSaving = false, event = {} }) => {
    const { categories } = useContext(EventsContext);
    const [categoryIds, setCategoryIds] = useState(event.categoryIds || []);
    const [errorMessage, setErrorMessage] = useState('');

    const toggleCategory = (id) => {
        if (categoryIds.includes(id)) {
            setCategoryIds(categoryIds.filter((categoryId) => categoryId !== id));
        } else {
            setCategoryIds([...categoryIds, id]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = new FormData(e.target);
        const startTime = new Date(form.get('startTime')).toISOString();
        const endTime = new Date(form.get('endTime')).toISOString();
        // trim() removes spaces, so a field with only spaces counts as empty
        const title = form.get('title').trim();
        const description = form.get('description').trim();
        const image = form.get('image').trim();
        const location = form.get('location').trim();

        if (!title || !description || !image || !location) {
            setErrorMessage('Fill in every field (spaces only do not count).');
            return;
        }

        if (categoryIds.length === 0) {
            setErrorMessage('Choose at least one category.');
            return;
        }
        if (endTime <= startTime) {
            setErrorMessage('The end time must be after the start time.');
            return;
        }

        setErrorMessage('');
        onSubmit({
            title,
            description,
            image,
            location,
            startTime,
            endTime,
            categoryIds,
        });
    };

    return (
        <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()} size="lg">
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <form onSubmit={handleSubmit}>
                            <Dialog.Header>
                                <Dialog.Title>{title}</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body>
                                <Stack gap={4}>
                                    <Field.Root required>
                                        <Field.Label>Title</Field.Label>
                                        <Input name="title" defaultValue={event.title} required />
                                    </Field.Root>
                                    <Field.Root required>
                                        <Field.Label>Description</Field.Label>
                                        <Textarea name="description" defaultValue={event.description} required />
                                    </Field.Root>
                                    <Field.Root required>
                                        <Field.Label>Image URL</Field.Label>
                                        <Input name="image" type="url" defaultValue={event.image} required />
                                    </Field.Root>
                                    <Field.Root required>
                                        <Field.Label>Location</Field.Label>
                                        <Input name="location" defaultValue={event.location} required />
                                    </Field.Root>
                                    <Field.Root required>
                                        <Field.Label>Start time</Field.Label>
                                        <Input name="startTime" type="datetime-local" defaultValue={toInputValue(event.startTime)} required />
                                    </Field.Root>
                                    <Field.Root required>
                                        <Field.Label>End time</Field.Label>
                                        <Input name="endTime" type="datetime-local" defaultValue={toInputValue(event.endTime)} required />
                                    </Field.Root>

                                    {/* No "required" here: that would make every checkbox required */}
                                    <Field.Root>
                                        <Field.Label>Categories (at least one)</Field.Label>
                                        <Wrap gap={4}>
                                            {categories.map((category) => (
                                                <Checkbox.Root
                                                    key={category.id}
                                                    checked={categoryIds.includes(category.id)}
                                                    onCheckedChange={() => toggleCategory(category.id)}
                                                >
                                                    <Checkbox.HiddenInput />
                                                    <Checkbox.Control />
                                                    <Checkbox.Label>{category.name}</Checkbox.Label>
                                                </Checkbox.Root>
                                            ))}
                                        </Wrap>
                                    </Field.Root>

                                    {errorMessage && <Text color="red.500">{errorMessage}</Text>}
                                </Stack>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Button variant="outline" onClick={onClose}>
                                    Cancel
                                </Button>
                                <Button type="submit" loading={isSaving}>
                                    Save
                                </Button>
                            </Dialog.Footer>
                        </form>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};
