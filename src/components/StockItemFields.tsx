import type {StockItemFormValues} from '@/lib/stockItemForm';
import styles from '@/styles/components/AddProductForm.module.css';

type StockItemFieldsProps = {
    values: StockItemFormValues;
    categories: { id: number; label: string }[];
    brands: { id: number; name: string }[];
    onChange: (values: StockItemFormValues) => void;
};

export default function StockItemFields({values, categories, brands, onChange}: StockItemFieldsProps) {
    return (
        <>
            <div className={styles.row}>
                <label>
                    Product name
                    <input
                        value={values.name}
                        onChange={(event) => onChange({...values, name: event.target.value})}
                        maxLength={150}
                    />
                </label>
                <label>
                    Category
                    <select
                        value={values.categoryId}
                        onChange={(event) => onChange({...values, categoryId: event.target.value})}
                    >
                        <option value="">Select a category</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.label}</option>
                        ))}
                    </select>
                </label>
            </div>

            <label>
                Description
                <textarea
                    rows={6}
                    value={values.description}
                    onChange={(event) => onChange({...values, description: event.target.value})}
                />
            </label>

            <div className={styles.row}>
                <label>
                    Stock quantity
                    <input
                        type="number"
                        min={0}
                        step={1}
                        value={values.qty}
                        onChange={(event) => onChange({...values, qty: event.target.value})}
                    />
                </label>
                <label>
                    Brand
                    <select
                        value={values.brandId}
                        onChange={(event) => onChange({...values, brandId: event.target.value})}
                    >
                        <option value="">No brand</option>
                        {brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>{brand.name}</option>
                        ))}
                    </select>
                </label>
            </div>

            <div className={styles.row}>
                <label>
                    Price (LKR)
                    <input
                        type="number"
                        min={0}
                        step={0.01}
                        value={values.price}
                        onChange={(event) => onChange({...values, price: event.target.value})}
                    />
                </label>
                <label>
                    SKU
                    <input
                        value={values.sku}
                        onChange={(event) => onChange({...values, sku: event.target.value})}
                        maxLength={50}
                    />
                </label>
            </div>
        </>
    );
}