import TweetTransformer from "./components/TweetTransformer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <main className="w-full max-w-md space-y-8">
        {/* Header */}
        <header className="text-center space-y-1">
          <h1 className="text-lg font-medium tracking-tight">TweetSmith</h1>
          <p className="text-sm text-muted">Refine your tweets with AI</p>
        </header>

        {/* Transformer */}
        <TweetTransformer />

        {/* Footer */}
        <footer className="text-center pt-8">
          <p className="text-[11px] text-muted/60">powered by ollama</p>
        </footer>
      </main>
    </div>
  );
}
