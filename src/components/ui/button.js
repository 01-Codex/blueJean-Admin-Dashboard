export default function Button({onClick, className, children, ...props}){
    return(
        <div>
            <button
                onClick={onClick}
                className={className}
            >
                    {children}
            </button>
        </div>
    )
}