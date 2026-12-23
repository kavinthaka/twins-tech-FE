type Category = {
    name: string;
    slug: string;
    active: boolean;
};

type Brand = {
    name: string;
};

// This request runs on the Next.js server when the admin opens Add Product.
async function loadOptions(path: string) {
    const baseUrl = process.env.SPRING_API_URL;
    if (!baseUrl) return null;

    try {
        const response = await fetch(baseUrl + path, {
            cache: 'no-store',
            signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) return null;

        // Spring Boot wraps the list inside the data field.
        const result = await response.json();
        if (Array.isArray(result.data)) return result.data;
    } catch {
        console.warn('Could not load product options from Spring Boot', path);
    }
    return null;
}

export async function getCategories() {
    const categories: Category[] | null = await loadOptions('/categories');
    if (!categories) return null;

    return categories.filter(category => category.active).map(category => ({
        slug: category.slug,
        label: category.name,
    }));
}

export async function getBrands() {
    const brands: Brand[] | null = await loadOptions('/brands');
    if (!brands) return null;

    return brands.map(brand => brand.name);
}
