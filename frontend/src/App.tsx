import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Router, Route } from 'wouter'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Route path="/">
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Fullstack Template</h1>
              <p className="text-muted-foreground">Ready to build</p>
            </div>
          </div>
        </Route>
      </Router>
    </QueryClientProvider>
  )
}

export default App
