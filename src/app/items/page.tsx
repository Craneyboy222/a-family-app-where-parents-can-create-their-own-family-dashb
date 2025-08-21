import Link from "next/link";
async function fetchItems() {
  const res = await fetch("/api/items", { cache: "no-store" });
  return res.ok ? res.json() : [];
}
export default async function ItemsPage() {
  const items = await fetchItems();
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">a family app where parents can create their own family dashboard that they can add features to that can be used by the whole family e.g. dinner schedule, chores, pocket money, family calendar etc. The app is loaded with helpful features and has a membership for each member of the family ie mum, dad, kids, grandparents: Items</h1>
      <Link className="text-blue-600 underline" href="/items/new">Create New</Link>
      <ul className="divide-y">
        {Array.isArray(items) && items.map((it: any) => (
          <li key={it.id} className="py-3">
            <div className="font-medium">{it.title}</div>
            {it.description && (<p className="text-sm text-gray-600">{it.description}</p>)}
          </li>
        ))}
      </ul>
    </main>
  );
}
