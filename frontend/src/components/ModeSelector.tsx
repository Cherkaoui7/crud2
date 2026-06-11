import { useMode } from '../context/ModeContext';

export const ModeSelector = () => {
  const { showModeSelector, setMode, setShowModeSelector } = useMode();

  if (!showModeSelector) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 shadow-xl max-w-md w-full mx-4">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Select Mode</h2>
        <p className="text-gray-600 mb-6">
          Choose how you want to connect to the database:
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setMode('online')}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            🌐 Online Mode (MySQL)
          </button>
          <button
            onClick={() => setMode('offline')}
            className="w-full py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            💾 Offline Mode (SQLite)
          </button>
        </div>
        <button
          onClick={() => setShowModeSelector(false)}
          className="mt-4 w-full py-2 text-gray-500 hover:text-gray-700 text-sm"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
};
