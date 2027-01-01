import {getBrands, getCategories} from '@/api/productOptions';
import EditProductForm from '@/components/EditProductForm';

type EditProductPageProps = {
    params: { id: string };
};

export default async function EditProductPage({params}: EditProductPageProps) {
    const [categories, brands] = await Promise.all([getCategories(), getBrands()]);

    return (
        <EditProductForm
            stockItemId={Number(params.id)}
            categories={categories ?? []}
            brands={brands ?? []}
        />
    );
}