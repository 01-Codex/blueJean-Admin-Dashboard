import Sidebar from "@/components/sidebar";

export default function WithLayout({children}) {
    return(
        <div className="grid grid-cols-12">
            <div className="col-span-1">
                <Sidebar/>
            </div>

            <div className="col-span-11 p-6 my-6 mr-8 border-2 border-gray-200 shadow-lg rounded-2xl bg-white">
                {children}
            </div>
        </div>
    )
}