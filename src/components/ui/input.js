export default function Input({type, className, placeholder, ...props}) {
    return(
         <input
            type={type}
            placeholder={placeholder}
            className={`h-14 w-full rounded-xl border border-gray-200 bg-gray-50 text-gray-700
                       placeholder:text-gray-400 px-5
                       shadow-[inset_0_1px_0_rgba(0,0,0,0.03)]
                       focus:bg-white focus:border-gray-300 focus:outline-none
                       focus:ring-4 focus:ring-gray-100 ${className}`}

            {...props}
        />
    )
}