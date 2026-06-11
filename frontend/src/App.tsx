import { ModeProvider, useMode } from './context/ModeContext';
import { ModeSelector } from './components/ModeSelector';
import { ItemList } from './components/ItemList';

const AppContent = () => {
  const { mode, isOnline, setShowModeSelector } = useMode();

  return (
    <div className="min-h-screen bg-gray-100">
      <ModeSelector />

      <div className="max-w-2xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">CRUD App</h1>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              isOnline ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
            }`}>
              {isOnline ? '🌐 Online' : '💾 Offline'}
            </span>
            <button
              onClick={() => setShowModeSelector(true)}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Switch Mode
            </button>
          </div>
        </div>

        {mode === null ? (
          <div className="text-center py-12 text-gray-500">
            Select a mode to continue...
          </div>
        ) : (
          <ItemList />
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <ModeProvider>
      <AppContent />
    </ModeProvider>
  );
}

export default App;
