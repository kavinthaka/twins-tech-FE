import {getBrands, getCategories} from '@/api/productOptions';
import AddProductForm from '@/components/AddProductForm';

export default async function AddProductPage() {
    // Both lists can load at the same time.
    const [categories, brands] = await Promise.all([getCategories(), getBrands()]);

    return <AddProductForm apiCategories={categories} apiBrands={brands}/>;
}
