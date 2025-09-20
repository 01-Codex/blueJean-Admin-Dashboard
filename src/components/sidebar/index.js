"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTachometerAlt, faUser, faWarehouse, faShoppingBasket, faFileInvoice } from "@fortawesome/free-solid-svg-icons";

export default function Sidebar() {
    const pathname = usePathname();

    const menuItems = [
        { text: "Dashboard", url: "/", icon: faTachometerAlt },
        { text: "Users", url: "/users", icon: faUser },
        { text: "Product Type", url: "/product-type", icon: faWarehouse },
        { text: "Products", url: "/products", icon: faShoppingBasket },
        { text: "Invoices", url: "/invoices", icon: faFileInvoice },
        { text: "Buyers", url: "/buyers", icon: faUser },
    ];

    return (
        <div className="h-screen w-20 bg-white flex flex-col items-center py-4">
            <ul className="flex flex-col gap-6 flex-1 justify-center">
                {menuItems.map((item, key) => {
                    const isActive = pathname === item.url;

                    return (
                        <li key={key}>
                            <Link href={item.url} className="flex items-center justify-center">
                                <div
                                    className={`h-12 w-12 flex items-center justify-center transition-colors duration-300 ease-in-out rounded-full transition
                                        ${
                                            isActive
                                                ? "bg-black text-white hover:bg-gray-800 hover:scale-95 hover:shadow-inner"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-95 hover:shadow-inner shadow-inner"
                                        }`}
                                >
                                    <FontAwesomeIcon icon={item.icon} className="text-xl" />
                                </div>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
