import { supabase } from "@/lib/supabase"

export default async function Home() {
  const { data, error } = await supabase.from("test").select("*")

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>

      {error ? (
        <pre className="text-red-500">
          {JSON.stringify(error, null, 2)}
        </pre>
      ) : (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
    </main>
  )
}