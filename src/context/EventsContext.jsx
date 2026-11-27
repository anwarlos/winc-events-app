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
            setEvents(await eventsResponse.json());
            setCategories(await categoriesResponse.json());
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
