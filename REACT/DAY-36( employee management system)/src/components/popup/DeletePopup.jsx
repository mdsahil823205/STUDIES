import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeDeletePopup } from "../../redux/features/popup/popup.slice";
import { DeleteEmployee } from "../../redux/thunk/employee.thunk";

const DeletePopup = () => {
    const dispatch = useDispatch();
    const userId = useSelector(state => state.popup.deletePopup)
    console.log(userId)

    const handleDelete = async () => {
        await dispatch(DeleteEmployee(userId))
        dispatch(closeDeletePopup())
    }
    return (
        <div onClick={() => { dispatch(closeDeletePopup()) }} className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex justify-center items-center p-4">
            <div onClick={(e) => e.stopPropagation()} className="bg-base-200 border border-base-300 rounded-box w-full max-w-sm p-6 relative shadow-2xl text-center">

                {/* Warning Icon */}
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-error/15 text-error">
                    <svg
                        className="size-6"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                </div>

                {/* Heading & Message */}
                <h2 className="text-xl font-semibold capitalize">delete employee?</h2>
                <p className="text-sm opacity-75 mt-2">
                    Are you sure you want to delete this employee? This action cannot be
                    undone.
                </p>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                    <button
                        onClick={() => {
                            dispatch(closeDeletePopup());
                        }}
                        type="button"
                        className="btn btn-ghost flex-1"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDelete}
                        type="button" className="btn btn-error flex-1">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeletePopup;
