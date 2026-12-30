import type {CategoryInput} from '@/api/categoryApi';

// Inputs hold text, so the numbers are text here.
export type CategoryFormValues = {
    name: string;
    slug: string;
    parentId: string; // Empty text means no parent.
    displayOrder: string;
    active: boolean;
};

// Example: "RAM & Storage" becomes "ram-storage".
export function makeSlug(name: string) {
    const words = name.toLowerCase().match(/[a-z0-9]+/g);
    if (words === null) return '';
    return words.join('-');
}

// Returns the first problem. Empty text means the form is fine.
export function findCategoryError(values: CategoryFormValues) {
    if (values.name.trim() === '') {
        return 'Enter a category name.';
    }
    if (values.slug.trim() === '') {
        return 'Enter a slug.';
    }
    if (!/^[a-z0-9-]+$/.test(values.slug.trim())) {
        return 'Use only small letters, numbers and hyphens in the slug.';
    }
    if (!/^[0-9]+$/.test(values.displayOrder)) {
        return 'Enter a display order of 0 or more.';
    }
    return '';
}

export function toCategoryInput(values: CategoryFormValues) {
    let parentId: number | null = null;
    if (values.parentId !== '') {
        parentId = Number(values.parentId);
    }

    const input: CategoryInput = {
        parentId: parentId,
        name: values.name.trim(),
        slug: values.slug.trim(),
        displayOrder: Number(values.displayOrder),
        active: values.active,
    };
    return input;
}