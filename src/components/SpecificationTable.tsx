"use client";

import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import styles from "@/styles/components/SpecificationTable.module.css";

export type SpecificationGroup = {
    title: string;
    rows: [string, string][];
};

type EditableRow = {
    id: number;
    name: string;
    value: string;
};

type Props = {
    initialGroup?: SpecificationGroup;
};

const processorExample: SpecificationGroup = {
    title: "Processor",
    rows: [
        ["Processor Type", "Intel Core 5 320"],
        ["Processor Speed", "1.5 GHz"],
        ["Processor Cores", "6"],
        ["Processor Cache", "6 MB Intel Smart Cache"],
    ],
};

export default function SpecificationTable({
                                               initialGroup = processorExample,
                                           }: Props) {
    const [rows, setRows] = useState<EditableRow[]>(() =>
        initialGroup.rows.map(([name, value], id) => ({ id, name, value }))
    );

    const nextId = useRef(initialGroup.rows.length);
    const focusRowId = useRef<number | null>(null);

    function addRow() {
        const id = nextId.current++;
        focusRowId.current = id;
        setRows((current) => [...current, { id, name: "", value: "" }]);
    }

    function updateRow(id: number, field: "name" | "value", text: string) {
        setRows((current) =>
            current.map((row) =>
                row.id === id ? { ...row, [field]: text } : row
            )
        );
    }

    function removeRow(id: number) {
        setRows((current) => current.filter((row) => row.id !== id));
    }

    // Convert the editable rows into your existing [name, value] format.
    const savedRows: [string, string][] = rows
        .filter((row) => row.name.trim() && row.value.trim())
        .map((row) => [row.name.trim(), row.value]);

    const specifications: SpecificationGroup[] = savedRows.length
        ? [{ title: initialGroup.title.trim(), rows: savedRows }]
        : [];

    return (
        <section className={styles.section}>
            <h2>Specifications</h2>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th scope="col">Specification name</th>
                        <th scope="col">Value</th>
                        <th scope="col" className={styles.actionCell}>Action</th>
                    </tr>
                    </thead>

                    <tbody>
                    {rows.map((row, index) => (
                        <tr key={row.id}>
                            <td>
                                <input
                                    ref={(input) => {
                                        if (input && focusRowId.current === row.id) {
                                            input.focus();
                                            focusRowId.current = null;
                                        }
                                    }}
                                    aria-label={`Specification name, row ${index + 1}`}
                                    placeholder="e.g. RAM capacity"
                                    value={row.name}
                                    required={Boolean(row.value.trim())}
                                    pattern={row.value.trim() ? ".*\\S.*" : undefined}
                                    onChange={(event) =>
                                        updateRow(row.id, "name", event.target.value)
                                    }
                                />
                            </td>

                            <td>
                                <textarea
                                    ref={(textarea) => {
                                        textarea?.setCustomValidity(row.name.trim() && row.value && !row.value.trim()
                                            ? "Enter a specification value."
                                            : "");
                                    }}
                                    aria-label={`Specification value, row ${index + 1}`}
                                    placeholder="e.g. 16 GB"
                                    rows={2}
                                    value={row.value}
                                    required={Boolean(row.name.trim())}
                                    onChange={(event) =>
                                        updateRow(row.id, "value", event.target.value)
                                    }
                                />
                            </td>

                            <td className={styles.actionCell}>
                                <button
                                    type="button"
                                    aria-label={`Delete ${row.name || `row ${index + 1}`}`}
                                    onClick={() => removeRow(row.id)}
                                    className={styles.removeButton}
                                >
                                    <Trash2 size={18} aria-hidden="true" />
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <button
                type="button"
                onClick={addRow}
                className={styles.addButton}
            >
                + Add specification
            </button>

            <input
                type="hidden"
                name="specifications"
                value={JSON.stringify(specifications)}
            />
        </section>
    );
}
