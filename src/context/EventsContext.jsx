import { createContext, useEffect, useState } from 'react';

export const API_URL = 'http://localhost:3000';

export const EventsContext = createContext();

export const EventsProvider = ({ children }) => {
    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const fetchData = async () => {
        try {
            const eventsResponse = await fetch(`${API_URL}/events`);
            const categoriesResponse = await fetch(`${API_URL}/categories`);
            if (!eventsResponse.ok || !categoriesResponse.ok) throw new Error('Server error');
            const eventsData = await eventsResponse.json();
            const categoriesData = await categoriesResponse.json();
            // Only update the state when the server really sent two lists
            if (!Array.isArray(eventsData) || !Array.isArray(categoriesData)) throw new Error('Unexpected data');
            setEvents(eventsData);
            setCategories(categoriesData);
            setHasError(false);
        } catch {
            setHasError(true);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <EventsContext.Provider value={{ events, categories, isLoading, hasError, fetchData }}>
            {children}
        </EventsContext.Provider>
    );
};
