// src/App.tsx
import { Layout } from '@/components/layout';
import { ThemeProvider } from '@/contexts/ThemeContext';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <div className="max-w-4xl mx-auto">
          {/* Phase 1 Demo Content */}
          <div className="text-center space-y-6">
            <div className="animate-fade-in">
              <h1 className="text-4xl font-bold text-foreground mb-2">
                Welcome to Expense Tracker
              </h1>
              <p className="text-lg text-muted-foreground">
                Your smart budget management solution
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="card-elevated p-6 animate-slide-up">
                <div className="text-3xl mb-3">📊</div>
                <h3 className="text-lg font-semibold mb-2">Track Expenses</h3>
                <p className="text-sm text-muted-foreground">
                  Monitor your daily spending with smart categorization
                </p>
              </div>

              <div className="card-elevated p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="text-3xl mb-3">💰</div>
                <h3 className="text-lg font-semibold mb-2">Manage Budgets</h3>
                <p className="text-sm text-muted-foreground">
                  Set budgets and track your progress in real-time
                </p>
              </div>

              <div className="card-elevated p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-3xl mb-3">📈</div>
                <h3 className="text-lg font-semibold mb-2">Analyze Trends</h3>
                <p className="text-sm text-muted-foreground">
                  Visualize spending patterns with interactive charts
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950 rounded-lg border border-primary-200 dark:border-primary-800">
              <h2 className="text-xl font-semibold text-primary-700 dark:text-primary-300 mb-2">
                🎉 Phase 1 Complete!
              </h2>
              <p className="text-primary-600 dark:text-primary-400">
                Foundation setup is done. Theme switching, responsive design, and basic layout are working!
              </p>
            </div>
          </div>
        </div>
      </Layout>
    </ThemeProvider>
  );
}

export default App;