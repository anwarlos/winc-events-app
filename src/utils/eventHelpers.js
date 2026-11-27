export const getCategoryNames = (categoryIds, categories) =>
    categories.filter((category) => categoryIds.includes(category.id)).map((category) => category.name);

export const formatDateTime = (isoString) =>
    new Date(isoString).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

// "2023-03-10T18:00:00.000Z" -> "2023-03-10T18:00" for <input type="datetime-local">
export const toInputValue = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};
