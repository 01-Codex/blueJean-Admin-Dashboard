export default function Label({required, children}){

    return(
        <div>
            <label>
                {children}
            </label>
            {
                required && <span className="text-red-500">*</span>
            }
        </div>
    )
}