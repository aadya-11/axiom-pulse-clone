
// 'use client';

// import { useMemo } from 'react';
// import { useAppSelector, useAppDispatch } from '@/store/hooks';
// import { setSort, toggleSortOrder } from '@/store/slices/uiSlice';
// import { TokenCard } from '@/components/TokenCard/TokenCard';
// import { Skeleton } from '@/components/ui/skeleton';
// import { Button } from '@/components/ui/button';
// import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
// import { SortField } from '@/types/token';

interface TokenColumnProps {
//   category: 'newPairs' | 'finalStretch' | 'migrated';
  title: string;
}

// export function TokenColumn({ category, title }: TokenColumnProps) {
    
export function TokenColumn({title }: TokenColumnProps) {
//   const dispatch = useAppDispatch();
//   const tokens = useAppSelector(state => state.tokens[category]);
//   const loading = useAppSelector(state => state.tokens.loading[category]);
//   const sortConfig = useAppSelector(state => state.ui.sorting[category]);

//   const sortedTokens = useMemo(() => {
//     if (!tokens.length) return [];
    
//     return [...tokens].sort((a, b) => {
//       const aVal = a[sortConfig.by];
//       const bVal = b[sortConfig.by];
      
//       if (typeof aVal === 'number' && typeof bVal === 'number') {
//         return sortConfig.order === 'asc' ? aVal - bVal : bVal - aVal;
//       }
      
//       return 0;
//     });
//   }, [tokens, sortConfig]);

//   const handleSort = (field: SortField) => {
//     if (sortConfig.by === field) {
//       dispatch(toggleSortOrder(category));
//     } else {
//       dispatch(setSort({ column: category, by: field, order: 'desc' }));
//     }
//   };

//   const getSortIcon = (field: SortField) => {
//     if (sortConfig.by !== field) return <ArrowUpDown className="w-3 h-3" />;
//     return sortConfig.order === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
//   };

//   if (loading) {
//     return (
//       <div className="space-y-4">
//         <h2 className="text-xl font-bold mb-4">{title}</h2>
//         {Array.from({ length: 5 }).map((_, i) => (
//           <Skeleton key={i} className="h-64 w-full rounded-lg" />
//         ))}
//       </div>
//     );
//   }

  return (
    <div className="min-h-screen border border-gray-600 bg-gray-900 p-4">

      <div className="flex items-center justify-between">
        <h2 className="text-xl  text-white mb-2">{title}</h2>
<div className="w-40 border border-gray-600  rounded-full px-4 py-2 flex items-center justify-between text-white text-sm" >


<span>P1</span>
  <span>P2</span>
  <span>P3</span>


          {/* <SortButton
            active={sortConfig.by === 'price'}
            onClick={() => handleSort('price')}
            icon={getSortIcon('price')}
          >
            Price
          </SortButton>
          <SortButton
            active={sortConfig.by === 'marketCap'}
            onClick={() => handleSort('marketCap')}
            icon={getSortIcon('marketCap')}
          >
            MCap
          </SortButton>
          <SortButton
            active={sortConfig.by === 'volume24h'}
            onClick={() => handleSort('volume24h')}
            icon={getSortIcon('volume24h')}
          > */}
            {/* Volume */}
          {/* </SortButton>
          <SortButton
            active={sortConfig.by === 'age'}
            onClick={() => handleSort('age')}
            icon={getSortIcon('age')}
          >
            Age
          </SortButton> */}
        </div>
      </div>
     
      {/* <div className="space-y-3"> */}
        {/* {sortedTokens.map(token => (
          <TokenCard key={token.id} token={token} />
        ))} */}

    


      {/* </div> */}
      
    </div>
  );
}

// function SortButton({ 
//   children, 
//   active, 
//   onClick, 
//   icon 
// }: { 
//   children: React.ReactNode; 
//   active: boolean; 
//   onClick: () => void; 
//   icon: React.ReactNode;
// }) {
//   return (
//     <Button
//       variant={active ? 'default' : 'outline'}
//       size="sm"
//       onClick={onClick}
//       className="text-xs flex items-center gap-1"
//     >
//       {children}
//       {icon}
//     </Button>
//   );
// }