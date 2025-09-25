export default function OnlineLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="container mx-auto px-6 py-4">
            {children}
        </div>
    );
}
