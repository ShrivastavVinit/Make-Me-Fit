export const display = (field: any) =>
    typeof field === 'string' ? field : field?.display_value || '';

export const value = (field: any) =>
    typeof field === 'string' ? field : field?.value || '';
