import { useEffect, useState } from "react";
import { getProperties } from "@/lib/api";

export default function GoogleInsights() {
  const [query, setQuery] = useState("");
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reviews, setReviews] = useState<any[] | null>(null);
  const [placeInfo, setPlaceInfo] = useState<any | null>(null);
  const [properties, setProperties] = useState<any[]>([]);
  const [mappings, setMappings] = useState<Record<string, string>>({});

  useEffect(() => {
    getProperties().then((p) => setProperties(p || [])).catch(() => setProperties([]));
    fetch('/api/google/mappings')
      .then(r => r.json())
      .then(b => {
        if (b.success && Array.isArray(b.data)) {
          const map: Record<string, string> = {};
          b.data.forEach((m: any) => (map[m.propertyId] = m.place_id));
          setMappings(map);
        }
      })
      .catch(() => {});
  }, []);

  async function findPlace() {
    setError(null);
    setReviews(null);
    setPlaceInfo(null);
    setCandidates([]);
    if (!query) return setError("Please enter a search query (property name or address)");
    setLoading(true);
    try {
      const res = await fetch(`/api/google/find?q=${encodeURIComponent(query)}`);
      const body = await res.json();
      if (!res.ok) {
        setError(body.error || 'Failed to search Google Places');
      } else if (Array.isArray(body.data)) {
        setCandidates(body.data);
      } else {
        setCandidates([]);
      }
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function loadReviews(placeId: string) {
    setError(null);
    setReviews(null);
    setPlaceInfo(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/google/reviews?place_id=${encodeURIComponent(placeId)}`);
      const body = await res.json();
      if (!res.ok) {
        setError(body.error || 'Failed to fetch Google reviews');
      } else {
        setPlaceInfo(body.data.place);
        setReviews(body.data.reviews || []);
      }
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function saveMappingForSelected(placeId: string, placeName?: string) {
    // find a selected property id from UI (we use query to select a property if any)
    const matched = properties.find(p => p.name === query) || properties[0];
    if (!matched) return setError('No property selected to map');
    try {
      setLoading(true);
      const res = await fetch('/api/google/mappings', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ propertyId: matched.id, place_id: placeId, placeName })
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body.error || 'Failed to save mapping');
      } else {
        setMappings(prev => ({ ...prev, [matched.id]: placeId }));
      }
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function removeMapping(propertyId: string) {
    // simple remove locally and persist by posting null place_id
    try {
      setLoading(true);
      const res = await fetch('/api/google/mappings', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ propertyId, place_id: '' })
      });
      await res.json();
      setMappings(prev => { const c = { ...prev }; delete c[propertyId]; return c; });
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Google Insights</h1>

      <p className="text-muted-foreground mt-4">Search Google Places for a property and preview public reviews (requires server-side Google API key).</p>

      <div className="mt-6 flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search property name or address"
          className="flex-1 px-3 py-2 rounded-md border bg-background"
        />
        <button onClick={findPlace} disabled={loading} className="px-4 py-2 rounded-md bg-primary text-primary-foreground">
          {loading ? 'Searching...' : 'Find Place'}
        </button>
      </div>

      {error && <div className="mt-4 text-destructive">{error}</div>}

      {candidates.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="font-medium">Matching Places</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {candidates.map((c) => (
              <div key={c.place_id} className="p-3 border rounded-md bg-muted/5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{c.name}</div>
                    <div className="text-sm text-muted-foreground">{c.address}</div>
                  </div>
                  <div>
                    <button onClick={() => loadReviews(c.place_id)} className="px-3 py-1 rounded-md bg-accent text-accent-foreground mr-2">Load Reviews</button>
                    <button onClick={() => saveMappingForSelected(c.place_id, c.name)} className="px-3 py-1 rounded-md bg-primary text-primary-foreground">Map to Selected Property</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Property mapping UI */}
      <div className="mt-8">
        <h2 className="text-lg font-medium">Property → Google Place mappings</h2>
        <p className="text-sm text-muted-foreground">Select a property below and use the search results to map it to a Google Place ID. Mappings are stored server-side.</p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {properties.map((p) => (
            <div key={p.id} className="p-3 border rounded-md flex items-center justify-between">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-muted-foreground">{p.city}</div>
              </div>
              <div className="text-sm">
                {mappings[p.id] ? (
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-muted/10 rounded">{mappings[p.id]}</span>
                    <button onClick={() => removeMapping(p.id)} className="px-2 py-1 rounded bg-destructive text-destructive-foreground">Remove</button>
                  </div>
                ) : (
                  <button onClick={() => setQuery(p.name)} className="px-2 py-1 rounded bg-accent text-accent-foreground">Search & Map</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {placeInfo && (
        <div className="mt-6">
          <h3 className="font-medium">{placeInfo.name}</h3>
          <div className="text-sm text-muted-foreground">Rating: {placeInfo.rating} · {placeInfo.user_ratings_total} reviews</div>
        </div>
      )}

      {reviews && (
        <div className="mt-4 space-y-4">
          <h3 className="font-medium">Public Reviews</h3>
          {reviews.length === 0 && <div className="text-muted-foreground">No public reviews available.</div>}
          {reviews.map((r, idx) => (
            <div key={idx} className="p-3 border rounded-md">
              <div className="flex items-center justify-between">
                <div className="font-medium">{r.author_name}</div>
                <div className="text-sm text-muted-foreground">{r.relative_time_description || new Date((r.time || 0) * 1000).toLocaleDateString()}</div>
              </div>
              <div className="text-sm text-muted-foreground mt-2">Rating: {r.rating}</div>
              <p className="mt-2">{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
