export type WorkItem = {
    id: string
    src: string
    alt: string
    category: string
}

export const workItems: WorkItem[] = [
    { id: "01", src: "/work/work-1.jpg", alt: "Balayage transformation", category: "Balayage" },
    { id: "02", src: "/work/work-2.jpg", alt: "Precision cut", category: "Haircut & Styling" },
    { id: "03", src: "/work/work-3.jpg", alt: "Colour highlights", category: "Colour & Highlights" },
    { id: "04", src: "/work/work-4.jpg", alt: "Bridal updo", category: "Bridal Hair" },
    { id: "05", src: "/work/work-5.jpg", alt: "Keratin treatment", category: "Keratin Treatment" },
    { id: "06", src: "/work/work-6.jpg", alt: "Hair extensions", category: "Hair Extensions" },
]