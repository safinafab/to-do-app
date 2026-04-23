// import { useQuery } from '@tanstack/react-query';

// function ProductList() {
//   // Even with no dynamic params, you need a 'queryKey' for the cache
//   const { data, isLoading } = useQuery({
//     queryKey: ['all-products'], // Unique ID for this specific API call
//     queryFn: () => fetch('/api/products').then(res => res.json()),
//   });

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <ul>
//       {data.map(p => <li key={p.id}>{p.name}</li>)}
//     </ul>
//   );
// }
