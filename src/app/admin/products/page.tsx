import StockItemList from '@/components/StockItemList';
import {mockStockItems} from '@/lib/mockStockItems';

export default function StockItemsPage() {
    return <StockItemList items={mockStockItems}/>;
}