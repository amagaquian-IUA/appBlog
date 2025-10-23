export const tagsFormatter = (tags) => {
    if (!tags || tags.trim() === '') return []
    
    if (Array.isArray(tags)) return tags
    
    return tags
        .split(',')
        .map((tag) => tag.toLowerCase().trim().replace(/\s+/g, '_'))
        .filter((tag) => tag.length > 0)
}