import React, { useRef, useState } from 'react';
import { Send, ImageIcon, X, ChevronDown, Sparkles, Cpu, Check } from 'lucide-react';

const MessageInput = ({
  input,
  setInput,
  selectedImage,
  setSelectedImage,
  onSend,
  isLoading,
  modelType,
  setModelType,
}) => {
  const fileInputRef = useRef(null);
  const [isModelDropdownOpen, setModelDropdownOpen] = useState(false);

  const handleImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
    // 같은 파일도 다시 선택할 수 있도록 input 초기화
    e.target.value = '';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const models = [
    { id: 'pretrained', name: 'Gemini', icon: Sparkles, color: 'text-indigo-600' },
    { id: 'finetuned', name: 'Fine-tuned', icon: Cpu, color: 'text-emerald-600' },
  ];

  const currentModel = models.find(m => m.id === modelType) || models[0];

  return (
    <div className="p-4 md:p-6 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-2 flex flex-col gap-2 relative transition-all focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300">
        {/* Image Preview */}
        {selectedImage && (
          <div className="mx-2 mt-2 p-2 bg-gray-50 rounded-xl flex items-center gap-3 border border-gray-100 animate-fade-in">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-200">
              <img src={URL.createObjectURL(selectedImage)} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{selectedImage.name}</p>
              <p className="text-xs text-gray-400">{(selectedImage.size / 1024).toFixed(1)} KB</p>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="p-1 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-red-500"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Input Row */}
        <div className="flex items-center gap-2 p-1">
          {/* Model Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setModelDropdownOpen(!isModelDropdownOpen)}
              className="flex items-center gap-1.5 px-2 py-2 pr-1 text-sm font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all"
            >
              <currentModel.icon size={18} className={currentModel.color} />
              <span className="hidden sm:inline">{currentModel.name}</span>
              <ChevronDown size={14} className={`transition-transform opacity-50 ${isModelDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isModelDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setModelDropdownOpen(false)} />
                <div className="absolute bottom-full left-0 mb-2 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-20 min-w-[160px]">
                  {models.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => {
                        setModelType(model.id);
                        setModelDropdownOpen(false);
                      }}
                      className={`flex items-center gap-2 w-full px-3 py-2 text-sm transition-colors ${modelType === model.id
                        ? 'bg-gray-50 text-gray-900'
                        : 'text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                      <model.icon size={16} className={model.color} />
                      {model.name}
                      {modelType === model.id && (
                        <Check size={18} className="ml-auto text-indigo-600" strokeWidth={2.5} />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />
          <button
            onClick={() => fileInputRef.current.click()}
            className="p-3 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all"
            title="Upload Image"
          >
            <ImageIcon size={24} />
          </button>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe this image or ask a question..."
            className="flex-1 max-h-32 py-3 px-2 bg-transparent border-none focus:outline-none text-gray-700 placeholder-gray-400 resize-none font-medium text-[15px]"
            rows={1}
          />

          <button
            onClick={onSend}
            disabled={(!input.trim() && !selectedImage) || isLoading}
            className={`p-3 rounded-2xl transition-all duration-200 flex-shrink-0
              ${input.trim() || selectedImage
                ? 'bg-indigo-600 text-white shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5'
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
      <div className="text-center mt-3">
        <p className="text-xs text-gray-400">
          AI can make mistakes. Please verify important information.
        </p>
      </div>
    </div>
  );
};

export default MessageInput;
