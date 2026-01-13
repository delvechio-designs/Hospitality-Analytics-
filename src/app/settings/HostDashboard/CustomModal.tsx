import React from "react";
import ReactDOM from "react-dom";

interface CustomModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    showLogs?: boolean; // Prop to handle Show Logs checkbox
    onShowLogsChange?: (checked: boolean) => void; // Callback for checkbox state
    children: React.ReactNode;
    summary: string | undefined;
    location: string | undefined | null;
}

const CustomModal: React.FC<CustomModalProps> = ({
    isOpen,
    onClose,
    title,
    showLogs = false,
    onShowLogsChange,
    children,
    summary,
    location,
}) => {
    if (!isOpen) return null;

    const modalRoot = document.getElementById("modal-root");

    if (!modalRoot) {
        console.error("Modal root element not found. Please ensure a <div id='modal-root'></div> exists in your HTML.");
        return null;
    }

    return ReactDOM.createPortal(
        <div
            className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-lg w-[60vw] h-[80vh] overflow-scroll relative shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Fixed Header Section */}
                <div className="sticky top-0 bg-white z-10 px-6 py-3 border-b shadow">
                    {/* Title and Close Icon */}
                    <div className="flex justify-between items-center">
                        <h2
                            className="text-color text-center font-p-small font-semibold p-2"
                            style={{
                                fontWeight: "500",
                                fontSize: "16px",
                                fontStyle: "bold",
                                verticalAlign: "middle",
                            }}
                        >
                            {title}{location ? ', ' + location : ''}
                        </h2>
                        {/* Close Icon */}
                        <button
                            className="text-gray-500 hover:text-gray-800 text-xl font-bold"
                            onClick={onClose}
                            aria-label="Close Modal"
                        >
                            &times;
                        </button>
                    </div>



                    {/* Summary Section */}
                    {summary && (
                        <div className="mt-2">
                            <p
                                className="font-p-small text-gray-600 mt-1 pl-2"
                                style={{
                                    fontWeight: "400",
                                }}
                            >
                                {summary}
                            </p>
                        </div>
                    )}

                    {/* Show Logs Checkbox */}
                    {onShowLogsChange && (
                        <div className="mt-2 flex justify-end">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    className="form-checkbox"
                                    checked={showLogs}
                                    onChange={(e) => onShowLogsChange(e.target.checked)}
                                />
                                <span className="font-p-small font-normal text-color">
                                    Show Logs
                                </span>
                            </label>
                        </div>
                    )}

                </div>

                {/* Scrollable Content */}
                <div className="flex-grow overflow-y-auto px-6 py-4">{children}</div>
            </div>
        </div>,
        modalRoot
    );
};

export default CustomModal;
