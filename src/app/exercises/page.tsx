'use client';

import { useEffect, useState } from 'react';
import { Search, Dumbbell, ChevronRight, X, AlertTriangle, RefreshCw } from 'lucide-react';
import { getExercises, Exercise } from '@/services/storage';

export default function ExerciseLibraryPage() {
  const [mounted, setMounted] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  useEffect(() => {
    setMounted(true);
    setExercises(getExercises());
  }, []);

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-zinc-400 text-sm font-medium">Loading Library...</p>
      </div>
    );
  }

  const categories = ['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Neck'];

  // Filtering logic
  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.primaryMuscles.some(m => m.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ex.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || ex.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 pb-6">
      {/* Page Header */}
      <div>
        <span className="text-xs font-semibold text-emerald-400 tracking-widest uppercase">KNOWLEDGE BASE</span>
        <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">Exercise Library</h1>
        <p className="text-xs text-zinc-400 mt-1">
          Search and view instructions, common mistakes, and exercise alternatives.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Search by name, muscle..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs placeholder:text-zinc-500 text-zinc-200 focus:outline-none focus:border-emerald-500/50"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 text-[10px] font-bold"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills Slider */}
      <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-none -mx-4 px-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all shrink-0 ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-zinc-950 border-emerald-500 shadow-md shadow-emerald-500/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Exercises List */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block pl-1">
          Exercises ({filteredExercises.length})
        </span>

        {filteredExercises.length > 0 ? (
          <div className="bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden divide-y divide-zinc-850">
            {filteredExercises.map((ex) => (
              <button
                key={ex.id}
                onClick={() => setSelectedExercise(ex)}
                className="w-full flex items-center justify-between p-4 hover:bg-zinc-850/50 text-left transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-bold text-zinc-155 text-sm block">{ex.name}</span>
                  <div className="flex gap-2 items-center flex-wrap">
                    <span className="text-[9px] font-semibold text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
                      {ex.category}
                    </span>
                    <span className="text-[9px] text-zinc-500">
                      Primary: {ex.primaryMuscles.join(', ')}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-650 shrink-0" />
              </button>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-zinc-900/40 border border-zinc-900 border-dashed rounded-2xl">
            <Dumbbell className="w-8 h-8 text-zinc-650 mx-auto mb-2" />
            <p className="text-zinc-500 text-xs">No exercises match search criteria.</p>
          </div>
        )}
      </div>

      {/* Exercise Detail Overlay Modal */}
      {selectedExercise && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm p-4">
          {/* Modal box */}
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-t-3xl md:rounded-3xl max-h-[85vh] overflow-y-auto shadow-2xl p-5 space-y-5 animate-in slide-in-from-bottom duration-300">
            
            {/* Modal Header */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded">
                  {selectedExercise.category}
                </span>
                <h3 className="text-lg font-extrabold text-zinc-50 mt-1.5">{selectedExercise.name}</h3>
              </div>
              <button
                onClick={() => setSelectedExercise(null)}
                className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Purpose */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Purpose</span>
              <p className="text-xs text-zinc-350 leading-relaxed italic">
                "{selectedExercise.purpose}"
              </p>
            </div>

            {/* Target Muscles */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Primary Muscles</span>
                <div className="flex flex-wrap gap-1">
                  {selectedExercise.primaryMuscles.map((m, i) => (
                    <span key={i} className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[10px] font-medium">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              {selectedExercise.secondaryMuscles.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-1">Secondary</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedExercise.secondaryMuscles.map((m, i) => (
                      <span key={i} className="px-2 py-0.5 bg-zinc-850 text-zinc-450 rounded text-[10px]">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Instructions</span>
              <ol className="text-xs text-zinc-300 space-y-2 list-decimal pl-4">
                {selectedExercise.instructions.map((inst, index) => (
                  <li key={index} className="leading-relaxed pl-1">
                    {inst}
                  </li>
                ))}
              </ol>
            </div>

            {/* Common Mistakes */}
            {selectedExercise.commonMistakes.length > 0 && (
              <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-3.5 space-y-1.5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 fill-amber-500/10" />
                  Common Mistakes
                </span>
                <ul className="text-xs text-amber-300/80 space-y-1 list-disc pl-4">
                  {selectedExercise.commonMistakes.map((mistake, index) => (
                    <li key={index} className="leading-relaxed">
                      {mistake}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Alternatives */}
            {selectedExercise.alternatives.length > 0 && (
              <div className="bg-zinc-850/50 border border-zinc-800 rounded-xl p-3.5 space-y-1.5">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 text-zinc-400" />
                  Recommended Alternatives
                </span>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {selectedExercise.alternatives.map((altName, i) => (
                    <span key={i} className="text-[10px] bg-zinc-800 border border-zinc-700/60 text-zinc-300 px-2 py-0.5 rounded-md font-medium">
                      {altName}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
          </div>
        </div>
      )}
    </div>
  );
}
