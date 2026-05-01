
export const CommonButton = ({ title, disabled, onClick, type = "button" }) => {
    return (
        <button type={type} disabled={disabled} onClick={onClick} className="py-2 px-4 bg-rose-400 text-white hover:bg-rose-500 rounded disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer   ">
            {title}
        </button>
    )
}
