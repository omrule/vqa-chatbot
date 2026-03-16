import React, { useEffect, useState } from 'react';
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react';

const ModalBackdrop = ({ children, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200); // Wait for animation
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-colors duration-200 ${isVisible ? 'bg-black/60' : 'bg-black/0'}`}
      onClick={handleClose}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transition-all duration-200 transform ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export const AlertModal = ({ isOpen, onClose, title, message, type = 'error' }) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle className="text-green-500" size={32} />;
      case 'error': return <AlertCircle className="text-red-500" size={32} />;
      default: return <Info className="text-blue-500" size={32} />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success': return 'bg-green-50';
      case 'error': return 'bg-red-50';
      default: return 'bg-blue-50';
    }
  };

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="p-6 flex flex-col items-center text-center">
        <div className={`w-16 h-16 rounded-full ${getBgColor()} flex items-center justify-center mb-4`}>
          {getIcon()}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {message}
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 bg-gray-900 hover:bg-black text-white font-bold rounded-xl transition-all active:scale-95"
        >
          확인
        </button>
      </div>
    </ModalBackdrop>
  );
};

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = '확인', cancelText = '취소', isDestructive = false }) => {
  if (!isOpen) return null;

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="p-6 flex flex-col items-center text-center">
        <div className={`w-16 h-16 rounded-full ${isDestructive ? 'bg-red-50' : 'bg-blue-50'} flex items-center justify-center mb-4`}>
          {isDestructive ? (
            <AlertCircle className="text-red-500" size={32} />
          ) : (
            <Info className="text-blue-500" size={32} />
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {message}
        </p>
        <div className="flex gap-3 w-full">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-all active:scale-95"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 py-3 font-bold rounded-xl transition-all active:scale-95 text-white shadow-lg ${isDestructive
                ? 'bg-red-600 hover:bg-red-700 shadow-red-500/30'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/30'
              }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};
