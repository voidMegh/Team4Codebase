import React, { useEffect, useState } from 'react';

// Displays a Bootstrap Toast message that automatically hides
const ToastMessage = ({ message, type, onClose }) => {
    const [isVisible, setIsVisible] = useState(true);

    // Determine color and icon based on message type
    const getClasses = (type) => {
        switch (type) {
            case 'success':
                return { bg: 'bg-success'};
            case 'danger':
                return { bg: 'bg-danger' };
            case 'warning':
                return { bg: 'bg-warning', icon: '⚠️' };
            case 'info':
            default:
                return { bg: 'bg-info', icon: 'ℹ️' };
        }
    };

    const { bg, icon } = getClasses(type);

    useEffect(() => {
        if (isVisible) {
            // Auto-hide after 4 seconds (4000ms)
            const timer = setTimeout(() => {
                setIsVisible(false);
                setTimeout(onClose, 500); // Wait for fade-out before removal
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div
            className={`toast show align-items-center text-white border-0 ${bg}`}
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 1050, transition: 'opacity 0.5s' }}
        >
            <div className="d-flex">
                <div className="toast-body fw-bold">
                    {icon} {message}
                </div>
                <button
                    type="button"
                    className="btn-close btn-close-white me-2 m-auto"
                    onClick={() => setIsVisible(false)}
                    aria-label="Close"
                ></button>
            </div>
        </div>
    );
};

export default ToastMessage;