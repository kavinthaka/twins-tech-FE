import type {Category} from '@/api/categoryApi';
import type {CategoryFormValues} from '@/lib/categoryForm';
import styles from '@/styles/components/AdminPopup.module.css';

type CategoryFieldsProps = {
    values: CategoryFormValues;
    parentOptions: Category[];
    onChange: (values: CategoryFormValues) => void;
};

export default function CategoryFields({values, parentOptions, onChange}: CategoryFieldsProps) {
    return (
        <div className={styles.fields}>
            <label className={styles.field}>
                Category name
                <input
                    value={values.name}
                    onChange={(event) => onChange({...values, name: event.target.value})}
                    maxLength={100}
                />
            </label>

            <label className={styles.field}>
                Slug (used in the page link)
                <input
                    value={values.slug}
                    onChange={(event) => onChange({...values, slug: event.target.value})}
                    maxLength={150}
                />
            </label>

            <label className={styles.field}>
                Parent category
                <select
                    value={values.parentId}
                    onChange={(event) => onChange({...values, parentId: event.target.value})}
                >
                    <option value="">No parent</option>
                    {parentOptions.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>
            </label>

            <label className={styles.field}>
                Display order (lower numbers come first)
                <input
                    type="number"
                    min={0}
                    max={2147483647}
                    value={values.displayOrder}
                    onChange={(event) => onChange({...values, displayOrder: event.target.value})}
                />
            </label>

            <label className={styles.checkboxField}>
                <input
                    type="checkbox"
                    checked={values.active}
                    onChange={(event) => onChange({...values, active: event.target.checked})}
                />
                Active
            </label>
        </div>
    );
}