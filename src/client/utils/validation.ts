export const RULES = {
    age: { min: 10, max: 100 },
    height: { min: 100, max: 250 },
    weight: { min: 30, max: 300 },
    fat_percentage: { min: 3, max: 60 },
} as const;

const REQUIRED = ['age', 'height', 'weight'];

export function validateField(name: string, val: string): string {
    const v = val.trim();
    if (REQUIRED.includes(name) && !v) {
        return 'This field is required.';
    }
    if (!v) return '';
    const num = Number(v);
    if (name === 'age' && (isNaN(num) || num < RULES.age.min || num > RULES.age.max)) {
        return `Age must be ${RULES.age.min}–${RULES.age.max}.`;
    }
    if (name === 'height' && (isNaN(num) || num < RULES.height.min || num > RULES.height.max)) {
        return `Height must be ${RULES.height.min}–${RULES.height.max} cm.`;
    }
    if (name === 'weight' && (isNaN(num) || num < RULES.weight.min || num > RULES.weight.max)) {
        return `Weight must be ${RULES.weight.min}–${RULES.weight.max} kg.`;
    }
    if (name === 'fat_percentage' && (isNaN(num) || num < RULES.fat_percentage.min || num > RULES.fat_percentage.max)) {
        return `Body fat must be ${RULES.fat_percentage.min}–${RULES.fat_percentage.max}%.`;
    }
    return '';
}

export function validateAll(data: Record<string, string>): Record<string, string> {
    const errors: Record<string, string> = {};
    for (const [key, val] of Object.entries(data)) {
        const err = validateField(key, val);
        if (err) errors[key] = err;
    }
    return errors;
}
